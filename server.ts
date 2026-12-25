import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-helium';

const app = express();
app.use(express.json({ limit: '1mb' }));

// Read syllabus text once at boot from fixed, verified workspace path
const SYLLABUS_PATH = path.resolve(
  process.cwd(),
  'public',
  'assets',
  'aistudio',
  'c_ng_n_t_p_cu_i_h_c_k_i_ls_dl_8_b12306ff.txt'
);

let syllabusContext = '';
try {
  if (fs.existsSync(SYLLABUS_PATH)) {
    syllabusContext = fs.readFileSync(SYLLABUS_PATH, 'utf8');
  }
} catch {
  syllabusContext = '';
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function formatApiError(err: unknown): { status: number; message: string } {
  const e = err as { status?: number; message?: string; code?: number };
  const status = typeof e?.status === 'number' ? e.status : typeof e?.code === 'number' ? e.code : 500;
  const raw = String(e?.message || 'Lỗi không xác định');

  if (status === 403 || raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || status === 401) {
    return {
      status: 403,
      message: 'Khóa API Gemini chưa hợp lệ hoặc thiếu quyền. Vui lòng kiểm tra trong mục Settings > Secrets.',
    };
  }
  if (status === 429 || raw.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'Hệ thống đang tạm quá tải hoặc hết hạn mức. Vui lòng đợi ít phút rồi thử lại.',
    };
  }
  return {
    status: status >= 400 && status < 600 ? status : 500,
    message: `Không thể kết nối AI lúc này (${raw.slice(0, 140)}). Vui lòng thử lại.`,
  };
}

function safeParseJson<T>(raw: string | undefined): T | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced?.[1]) {
      try {
        return JSON.parse(fenced[1].trim()) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

function clamp(num: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, num));
}

function roundQuarter(num: number, max: number): number {
  const c = clamp(Number.isFinite(num) ? num : 0, 0, max);
  return Math.min(max, Math.round(c * 4) / 4);
}

// ============================================================================
// 1. EZ SỬ CHATBOT ENDPOINT
// ============================================================================
app.post('/api/chat', async (req, res) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập trong Settings > Secrets.',
      });
      return;
    }

    const body = req.body as {
      messages?: Array<{ role?: string; text?: string }>;
      questionContext?: string;
    };

    const incoming = Array.isArray(body?.messages) ? body.messages : [];
    const cleaned = incoming
      .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m?.text === 'string' && m.text.trim().length > 0)
      .slice(-12)
      .map((m) => ({
        role: m.role as 'user' | 'assistant',
        text: m.text!.trim().slice(0, 1800),
      }));

    if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
      res.status(400).json({ error: 'Vui lòng nhập câu hỏi của bạn.' });
      return;
    }

    const extraContext =
      typeof body?.questionContext === 'string' && body.questionContext.trim()
        ? `\nCâu hỏi học sinh đang xem:\n${body.questionContext.trim().slice(0, 800)}`
        : '';

    const systemInstruction = `Bạn là EZ Sử — trợ lý gia sư thân thiện, vui vẻ và chính xác dành cho học sinh lớp 8 ôn tập môn Lịch sử & Địa lí 8 (Cuối học kì I, năm học 2026–2027).
Nguyên tắc trả lời:
- Luôn trả lời bằng tiếng Việt dễ hiểu, ngắn gọn, rõ ý (ưu tiên gạch đầu dòng khi giải thích nhiều ý).
- Bám sát đề cương ôn tập chuẩn đính kèm bên dưới; lưu ý các đáp án chuẩn như Địa lí 8 Phần I Câu 7 là C (4 vùng), Lịch sử 8 Phần A Câu 6 là A (Nguyễn Hữu Cầu – Quận He), hai vành đai sinh khoáng lớn là Thái Bình Dương và Địa Trung Hải, nhiệt độ TB năm trên 20°C trừ vùng núi cao.
- Không bịa số liệu lịch sử/địa lí; nếu học sinh hỏi mẹo nhớ hoặc giải thích câu hỏi, hãy giải thích tận tình và dễ nhớ.
- Không dùng thẻ HTML thô trong câu trả lời.${extraContext}

=== TÀI LIỆU ĐỀ CƯƠNG THAM KHẢO ===
${syllabusContext.slice(0, 24000)}`;

    const conversationInput = cleaned.map((m) => ({
      type: m.role === 'user' ? ('user_input' as const) : ('model_output' as const),
      content: [{ type: 'text' as const, text: m.text }],
    }));

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      input: conversationInput,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'EZ Sử chưa tạo được câu trả lời. Bạn thử hỏi lại nhé!' });
      return;
    }

    res.json({ reply });
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// ============================================================================
// 2. AI EXAM GENERATOR (A4 Vietnamese THCS Format per HD_2562390a.txt)
// ============================================================================
app.post('/api/exam/generate', async (req, res) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập trong Settings > Secrets.',
      });
      return;
    }

    const raw = (req.body ?? {}) as Record<string, unknown>;
    const subject =
      raw.subject === 'dia-li' || raw.subject === 'lich-su' || raw.subject === 'both'
        ? raw.subject
        : 'both';
    const difficulty =
      raw.difficulty === 'basic' || raw.difficulty === 'standard' || raw.difficulty === 'advanced'
        ? raw.difficulty
        : 'standard';

    const mcqCount = clamp(Math.round(Number(raw.mcqCount) || 12), 4, 24);
    const essayCount = clamp(Math.round(Number(raw.essayCount) || 2), 1, 4);
    const durationMinutes = clamp(Math.round(Number(raw.durationMinutes) || 60), 15, 120);
    const departmentName = String(raw.departmentName || 'PHÒNG GD&ĐT QUẬN/HUYỆN').trim().slice(0, 80);
    const schoolName = String(raw.schoolName || 'TRƯỜNG THCS ...').trim().slice(0, 80);
    const examTitle = String(raw.examTitle || 'KIỂM TRA CUỐI HỌC KÌ I').trim().slice(0, 80);
    const schoolYear = String(raw.schoolYear || '2026 – 2027').trim().slice(0, 30);
    const examCode = String(raw.examCode || String(Math.floor(101 + Math.random() * 89))).trim().slice(0, 12);

    const mcqPointsEach = 0.25;
    const mcqSectionPoints = Math.round(mcqCount * mcqPointsEach * 100) / 100;
    const essaySectionPoints = Math.round((10 - mcqSectionPoints) * 100) / 100;

    // Distribute essay points neatly into multiples of 0.25 summing to essaySectionPoints
    const baseQuarterSteps = Math.floor((essaySectionPoints / essayCount) * 4);
    const totalSteps = Math.round(essaySectionPoints * 4);
    let remainingSteps = totalSteps - baseQuarterSteps * essayCount;
    const essayPointTargets = Array.from({ length: essayCount }, () => {
      const bonus = remainingSteps > 0 ? 1 : 0;
      if (remainingSteps > 0) remainingSteps--;
      return (baseQuarterSteps + bonus) * 0.25;
    });

    const subjectPrompt =
      subject === 'both'
        ? 'Tổ hợp Lịch sử & Địa lí 8 (chia đều khoảng 50% Địa lí 8 và 50% Lịch sử 8).'
        : subject === 'dia-li'
          ? 'Chỉ môn Địa lí 8 (tất cả câu hỏi thuộc phạm vi Địa lí 8 trong đề cương).'
          : 'Chỉ môn Lịch sử 8 (tất cả câu hỏi thuộc phạm vi Lịch sử 8 trong đề cương).';

    const difficultyPrompt =
      difficulty === 'basic'
        ? 'Mức độ cơ bản (nhận biết và thông hiểu là chính, bám sát câu hỏi trong đề cương).'
        : difficulty === 'advanced'
          ? 'Mức độ nâng cao (thêm câu vận dụng, liên hệ, phân tích số liệu và tư liệu lịch sử sâu hơn nhưng vẫn nằm trong kiến thức HK I lớp 8).'
          : 'Mức độ chuẩn kiểm tra học kì THCS (khoảng 40% nhận biết, 40% thông hiểu, 20% vận dụng).';

    const prompt = `Hãy biên soạn 1 đề kiểm tra cuối học kì I môn Lịch sử & Địa lí lớp 8 năm học ${schoolYear} theo đúng khung ma trận và kiến thức từ đề cương bên dưới.
Yêu cầu cấu trúc BẮT BUỘC:
- Phạm vi: ${subjectPrompt}
- Mức độ: ${difficultyPrompt}
- Phần I. TRẮC NGHIỆM: Đúng ${mcqCount} câu hỏi (mỗi câu ${mcqPointsEach} điểm, tổng ${mcqSectionPoints} điểm). Có 4 phương án A, B, C, D rõ ràng, chỉ 1 đáp án đúng duy nhất. Ghi rõ giải thích ngắn gọn cho đáp án đúng.
- Phần II. TỰ LUẬN: Đúng ${essayCount} câu hỏi (tổng ${essaySectionPoints} điểm). Điểm mục tiêu lần lượt là: ${essayPointTargets.map((p, i) => `Câu ${i + 1}: ${p}đ`).join(', ')}.
  + Với mỗi câu tự luận, cung cấp "rubric" chia nhỏ điểm đến từng bước giải (mỗi bước là bội số 0,25 điểm, TỔNG điểm các bước trong rubric PHẢI bằng đúng điểm của câu đó).
  + Cung cấp "sampleAnswer" đầy đủ, mạch lạc để làm hướng dẫn chấm chuẩn.
  + Nếu có câu phân tích số liệu Địa lí (Sông Hồng – Sơn Tây hoặc Hà Nội), có thể kèm bảng số liệu chính xác trong "hasDataTable" (lưu ý dùng ký hiệu chuẩn như °C, m³/s).
- Lưu ý kiến thức chuẩn từ đề cương:
  + Địa lí: Đồi núi 3/4, đồng bằng 1/4; khu vực đồi núi chia 4 vùng; hai vành đai sinh khoáng lớn là Thái Bình Dương và Địa Trung Hải; nhiệt độ TB năm trên 20°C (trừ vùng núi cao); Sông Hồng Sơn Tây lũ T6–T10 (max T8: 9.246, min T3: 914, TB ≈ 3.632,6 m³/s); Hà Nội biên độ nhiệt 12,8°C, tổng mưa 1.670 mm.
  + Lịch sử: Quận He là Nguyễn Hữu Cầu; Tây Sơn bùng nổ năm 1771 tại Đàng Trong, đánh tan Xiêm và Thanh; Đàng Ngoài ruộng công biến thành ruộng tư; Công giáo du nhập 1533; Anh thứ 3 thế giới, Đức đứng đầu châu Âu và thứ 2 thế giới cuối thế kỉ XIX.

=== ĐỀ CƯƠNG GỐC ===
${syllabusContext.slice(0, 22000)}`;

    const schema = {
      type: 'object',
      properties: {
        mcqs: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              number: { type: 'integer' },
              subject: { type: 'string', enum: ['dia-li', 'lich-su'] },
              question: { type: 'string' },
              options: {
                type: 'object',
                properties: {
                  A: { type: 'string' },
                  B: { type: 'string' },
                  C: { type: 'string' },
                  D: { type: 'string' },
                },
                required: ['A', 'B', 'C', 'D'],
              },
              correctKey: { type: 'string', enum: ['A', 'B', 'C', 'D'] },
              explanation: { type: 'string' },
            },
            required: ['number', 'subject', 'question', 'options', 'correctKey'],
          },
        },
        essays: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              number: { type: 'integer' },
              subject: { type: 'string', enum: ['dia-li', 'lich-su'] },
              question: { type: 'string' },
              points: { type: 'number' },
              rubric: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    label: { type: 'string' },
                    content: { type: 'string' },
                    points: { type: 'number' },
                  },
                  required: ['label', 'content', 'points'],
                },
              },
              sampleAnswer: { type: 'string' },
            },
            required: ['number', 'subject', 'question', 'points', 'rubric', 'sampleAnswer'],
          },
        },
      },
      required: ['mcqs', 'essays'],
    };

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      input: prompt,
      system_instruction:
        'Bạn là chuyên viên khảo thí THCS Việt Nam. Chỉ xuất JSON hợp lệ đúng theo schema, ngôn ngữ tiếng Việt chuẩn mực sư phạm, không bịa sai số liệu.',
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema,
      },
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const parsed = safeParseJson<{
      mcqs?: Array<{
        number: number;
        subject: 'dia-li' | 'lich-su';
        question: string;
        options: { A: string; B: string; C: string; D: string };
        correctKey: 'A' | 'B' | 'C' | 'D';
        explanation?: string;
      }>;
      essays?: Array<{
        number: number;
        subject: 'dia-li' | 'lich-su';
        question: string;
        points: number;
        rubric: Array<{ label: string; content: string; points: number }>;
        sampleAnswer: string;
      }>;
    }>(interaction.output_text);

    if (!parsed || !Array.isArray(parsed.mcqs) || !Array.isArray(parsed.essays) || parsed.mcqs.length === 0) {
      res.status(502).json({ error: 'AI trả về cấu trúc đề chưa hợp lệ. Vui lòng thử tạo lại đề.' });
      return;
    }

    const mcqs = parsed.mcqs.slice(0, mcqCount).map((m, i) => ({
      number: i + 1,
      subject: m.subject === 'lich-su' ? 'lich-su' : 'dia-li',
      question: String(m.question || '').trim(),
      options: {
        A: String(m.options?.A || '').trim(),
        B: String(m.options?.B || '').trim(),
        C: String(m.options?.C || '').trim(),
        D: String(m.options?.D || '').trim(),
      },
      correctKey: (['A', 'B', 'C', 'D'].includes(m.correctKey) ? m.correctKey : 'A') as 'A' | 'B' | 'C' | 'D',
      points: mcqPointsEach,
      explanation: m.explanation ? String(m.explanation).trim() : undefined,
    }));

    const essays = parsed.essays.slice(0, essayCount).map((e, i) => {
      const targetPts = essayPointTargets[i] ?? roundQuarter(Number(e.points) || 1, 10);
      const rawRubric = Array.isArray(e.rubric) && e.rubric.length > 0 ? e.rubric : [{ label: 'a', content: e.sampleAnswer || 'Đáp án mẫu', points: targetPts }];
      const rubricTotal = rawRubric.reduce((s, r) => s + (Number(r.points) || 0), 0);
      const normalizedRubric = rawRubric.map((r, rIdx) => {
        if (rubricTotal <= 0) {
          return {
            label: String(r.label || `Ý ${rIdx + 1}`).trim(),
            content: String(r.content || '').trim(),
            points: rIdx === 0 ? targetPts : 0,
          };
        }
        return {
          label: String(r.label || `Ý ${rIdx + 1}`).trim(),
          content: String(r.content || '').trim(),
          points: roundQuarter(((Number(r.points) || 0) / rubricTotal) * targetPts, targetPts),
        };
      });
      // Adjust final step so sum matches targetPts exactly
      const sumSoFar = normalizedRubric.slice(0, -1).reduce((s, r) => s + r.points, 0);
      const last = normalizedRubric[normalizedRubric.length - 1];
      if (last) {
        last.points = Math.max(0.25, Math.round((targetPts - sumSoFar) * 4) / 4);
      }

      return {
        number: i + 1,
        subject: e.subject === 'lich-su' ? 'lich-su' : 'dia-li',
        question: String(e.question || '').trim(),
        points: targetPts,
        rubric: normalizedRubric,
        sampleAnswer: String(e.sampleAnswer || '').trim(),
      };
    });

    const exam = {
      id: `exam-${Date.now()}`,
      createdAt: Date.now(),
      config: {
        departmentName,
        schoolName,
        examTitle,
        schoolYear,
        subject,
        durationMinutes,
        examCode,
        mcqCount: mcqs.length,
        essayCount: essays.length,
        difficulty,
      },
      totalPoints: 10,
      mcqSectionPoints: Math.round(mcqs.length * mcqPointsEach * 100) / 100,
      essaySectionPoints: Math.round(essays.reduce((s, e) => s + e.points, 0) * 100) / 100,
      mcqPointsEach,
      pageCount: mcqs.length + essays.length * 3 > 16 ? 2 : 1,
      mcqs,
      essays,
    };

    res.json({ exam });
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// ============================================================================
// 3. AI ESSAY GRADING (MCQ is graded deterministically on server!)
// ============================================================================
app.post('/api/exam/grade', async (req, res) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập trong Settings > Secrets.',
      });
      return;
    }

    const body = (req.body ?? {}) as {
      exam?: {
        mcqs?: Array<{ number: number; correctKey: string; points: number; question: string }>;
        essays?: Array<{
          number: number;
          question: string;
          points: number;
          rubric: Array<{ label: string; content: string; points: number }>;
          sampleAnswer: string;
        }>;
      };
      mcqAnswers?: Record<string, string>;
      essayAnswers?: Record<string, string>;
    };

    const mcqs = Array.isArray(body?.exam?.mcqs) ? body.exam!.mcqs : [];
    const essays = Array.isArray(body?.exam?.essays) ? body.exam!.essays : [];
    const mcqAnswers = body?.mcqAnswers && typeof body.mcqAnswers === 'object' ? body.mcqAnswers : {};
    const essayAnswers = body?.essayAnswers && typeof body.essayAnswers === 'object' ? body.essayAnswers : {};

    if (mcqs.length === 0 && essays.length === 0) {
      res.status(400).json({ error: 'Không tìm thấy nội dung đề thi để chấm.' });
      return;
    }

    // 1. Deterministic MCQ grading
    let mcqScore = 0;
    const mcqResults = mcqs.map((q) => {
      const studentChoice = String(mcqAnswers[String(q.number)] || '').trim().toUpperCase();
      const isCorrect = studentChoice === q.correctKey;
      const pts = Number(q.points) || 0.25;
      const score = isCorrect ? pts : 0;
      mcqScore += score;
      return {
        number: q.number,
        studentChoice,
        correctKey: q.correctKey,
        score,
        maxPoints: pts,
        isCorrect,
      };
    });
    mcqScore = Math.round(mcqScore * 100) / 100;

    // 2. AI Essay grading following exact rubric & "làm cách khác đúng vẫn cho điểm tối đa"
    const essayPayload = essays.map((e) => ({
      number: e.number,
      question: e.question,
      maxPoints: Number(e.points) || 0,
      rubric: e.rubric,
      sampleAnswer: e.sampleAnswer,
      studentAnswer: String(essayAnswers[String(e.number)] || '').trim().slice(0, 4000),
    }));

    const schema = {
      type: 'object',
      properties: {
        teacherComment: { type: 'string' },
        essayResults: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              number: { type: 'integer' },
              score: { type: 'number' },
              feedback: { type: 'string' },
              achievedPoints: { type: 'array', items: { type: 'string' } },
              missingPoints: { type: 'array', items: { type: 'string' } },
              stepBreakdown: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    label: { type: 'string' },
                    earned: { type: 'number' },
                    max: { type: 'number' },
                    comment: { type: 'string' },
                  },
                  required: ['label', 'earned', 'max', 'comment'],
                },
              },
            },
            required: ['number', 'score', 'feedback', 'achievedPoints', 'missingPoints', 'stepBreakdown'],
          },
        },
      },
      required: ['teacherComment', 'essayResults'],
    };

    const gradePrompt = `Bạn là giáo viên THCS chấm bài kiểm tra cuối học kì I môn Lịch sử & Địa lí 8.
Hãy chấm công tâm, chính xác các câu tự luận bên dưới dựa trên biểu điểm (rubric).
Nguyên tắc chấm:
- Nếu học sinh bỏ trống hoặc không viết gì -> 0 điểm.
- Nếu học sinh diễn đạt khác đáp án mẫu nhưng vẫn đúng ý và đầy đủ kiến thức -> VẪN CHO ĐIỂM TỐI ĐA theo đúng tinh thần "Học sinh làm cách khác đúng vẫn cho điểm tối đa".
- Điểm từng ý và điểm câu PHẢI là bội số của 0,25 và không vượt quá điểm tối đa (maxPoints).
- Viết nhận xét (feedback) rõ ràng, khích lệ và chỉ rõ ý đạt/ý thiếu.
- Học sinh đạt ${mcqScore}/${Math.round(mcqs.reduce((s, q) => s + (Number(q.points) || 0.25), 0) * 100) / 100}đ phần trắc nghiệm. Hãy viết "teacherComment" tổng thể ngắn gọn như lời phê của giáo viên (1–2 câu).

Dữ liệu chấm:
${JSON.stringify(essayPayload, null, 2)}`;

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      input: gradePrompt,
      system_instruction:
        'Bạn là giáo viên Lịch sử & Địa lí 8 giàu kinh nghiệm, chấm bài công bằng theo biểu điểm 0,25 điểm. Chỉ xuất JSON hợp lệ theo schema.',
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema,
      },
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const parsed = safeParseJson<{
      teacherComment?: string;
      essayResults?: Array<{
        number: number;
        score: number;
        feedback: string;
        achievedPoints: string[];
        missingPoints: string[];
        stepBreakdown: Array<{ label: string; earned: number; max: number; comment: string }>;
      }>;
    }>(interaction.output_text);

    if (!parsed || !Array.isArray(parsed.essayResults)) {
      res.status(502).json({ error: 'AI chưa trả về kết quả chấm hợp lệ. Vui lòng thử nộp lại.' });
      return;
    }

    const essayResults = essays.map((e) => {
      const studentAns = String(essayAnswers[String(e.number)] || '').trim();
      const maxPts = Number(e.points) || 0;
      if (!studentAns) {
        return {
          number: e.number,
          score: 0,
          maxPoints: maxPts,
          feedback: 'Học sinh bỏ trống chưa làm bài.',
          achievedPoints: [],
          missingPoints: ['Chưa trình bày bài làm.'],
          stepBreakdown: e.rubric.map((r) => ({
            label: r.label,
            earned: 0,
            max: r.points,
            comment: 'Chưa làm',
          })),
        };
      }

      const aiItem = parsed.essayResults!.find((r) => r.number === e.number);
      if (!aiItem) {
        return {
          number: e.number,
          score: 0,
          maxPoints: maxPts,
          feedback: 'Chưa chấm được câu này. Bạn có thể bấm Khiếu nại để AI chấm lại.',
          achievedPoints: [],
          missingPoints: [],
          stepBreakdown: [],
        };
      }

      const stepBreakdown = Array.isArray(aiItem.stepBreakdown)
        ? aiItem.stepBreakdown.map((st, idx) => {
            const maxStep = Number(e.rubric[idx]?.points ?? st.max ?? 0);
            return {
              label: String(st.label || e.rubric[idx]?.label || `Ý ${idx + 1}`),
              earned: roundQuarter(Number(st.earned) || 0, maxStep),
              max: maxStep,
              comment: String(st.comment || ''),
            };
          })
        : [];

      const safeScore = roundQuarter(Number(aiItem.score) || 0, maxPts);
      return {
        number: e.number,
        score: safeScore,
        maxPoints: maxPts,
        feedback: String(aiItem.feedback || '').trim(),
        achievedPoints: Array.isArray(aiItem.achievedPoints) ? aiItem.achievedPoints.map(String) : [],
        missingPoints: Array.isArray(aiItem.missingPoints) ? aiItem.missingPoints.map(String) : [],
        stepBreakdown,
      };
    });

    const essayScore = Math.round(essayResults.reduce((s, r) => s + r.score, 0) * 100) / 100;
    const maxScore = Math.round((mcqs.reduce((s, q) => s + (Number(q.points) || 0.25), 0) + essays.reduce((s, e) => s + (Number(e.points) || 0), 0)) * 100) / 100;
    const totalScore = Math.min(maxScore, Math.round((mcqScore + essayScore) * 100) / 100);

    res.json({
      result: {
        gradedAt: Date.now(),
        totalScore,
        maxScore,
        mcqScore,
        essayScore,
        teacherComment: String(parsed.teacherComment || 'Bài làm đã được chấm theo biểu điểm hướng dẫn.').trim(),
        mcqResults,
        essayResults,
        appeals: [],
      },
    });
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// ============================================================================
// 4. AI APPEAL / PHÚC KHẢO KHIẾU NẠI
// ============================================================================
app.post('/api/exam/appeal', async (req, res) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập trong Settings > Secrets.',
      });
      return;
    }

    const body = (req.body ?? {}) as {
      targetType?: 'mcq' | 'essay';
      questionNumber?: number;
      questionText?: string;
      rubricOrKey?: string;
      sampleAnswer?: string;
      studentAnswer?: string;
      previousScore?: number;
      maxPoints?: number;
      previousFeedback?: string;
      studentReason?: string;
    };

    const targetType = body.targetType === 'mcq' ? 'mcq' : 'essay';
    const questionNumber = Number(body.questionNumber) || 1;
    const maxPoints = clamp(Number(body.maxPoints) || 1, 0.25, 10);
    const previousScore = clamp(Number(body.previousScore) || 0, 0, maxPoints);
    const studentReason = String(body.studentReason || '').trim().slice(0, 1500);

    if (!studentReason || studentReason.length < 5) {
      res.status(400).json({ error: 'Vui lòng nêu rõ lý do khiếu nại (ít nhất 5 kí tự).' });
      return;
    }

    const schema = {
      type: 'object',
      properties: {
        verdict: { type: 'string', enum: ['accepted', 'partial', 'rejected'] },
        newScore: { type: 'number' },
        explanation: { type: 'string' },
        adjustedFeedback: { type: 'string' },
      },
      required: ['verdict', 'newScore', 'explanation', 'adjustedFeedback'],
    };

    const appealPrompt = `Bạn là Giáo viên Tổ trưởng chuyên môn Lịch sử & Địa lí 8 thực hiện PHÚC KHẢO bài thi theo đơn khiếu nại của học sinh.
Hãy đánh giá khách quan, công tâm, KHÔNG thiên vị và KHÔNG bảo thủ nếu lần chấm trước thực sự chấm sót ý đúng, sai sót đề hoặc hiểu chưa đúng cách diễn đạt tương đương của học sinh. Ngược lại, nếu học sinh khiếu nại không có căn cứ kiến thức chính xác, hãy giữ nguyên điểm và giải thích lịch sự, rõ ràng.

Thông tin câu hỏi khiếu nại:
- Loại câu: ${targetType === 'mcq' ? 'Trắc nghiệm' : 'Tự luận'} - Câu ${questionNumber}
- Đề bài: ${String(body.questionText || '').slice(0, 1500)}
- Đáp án / Biểu điểm chuẩn: ${String(body.rubricOrKey || '').slice(0, 2000)}
- Đáp án mẫu: ${String(body.sampleAnswer || '').slice(0, 2000)}
- Bài làm của học sinh: ${String(body.studentAnswer || '(Bỏ trống)').slice(0, 3000)}
- Điểm chấm trước: ${previousScore} / ${maxPoints}
- Nhận xét trước: ${String(body.previousFeedback || '').slice(0, 1000)}
- Lý do khiếu nại của học sinh: ${studentReason}

Quy tắc trả về JSON:
- verdict: "accepted" (chấp nhận tăng đủ điểm đề nghị), "partial" (chấp nhận một phần và điều chỉnh điểm), hoặc "rejected" (giữ nguyên điểm).
- newScore: Bội số của 0,25, trong khoảng 0 đến ${maxPoints}.
- explanation: Giải thích ngắn gọn, thuyết phục lý do chấp nhận hay giữ nguyên.
- adjustedFeedback: Nhận xét cập nhật cuối cùng cho câu này.

Đề cương gốc tham chiếu:
${syllabusContext.slice(0, 12000)}`;

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      input: appealPrompt,
      system_instruction:
        'Bạn là Giáo viên Tổ trưởng phúc khảo công tâm, bám sát kiến thức chuẩn và biểu điểm. Chỉ xuất JSON hợp lệ đúng schema.',
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema,
      },
      generation_config: { thinking_level: 'medium' },
      store: false,
    });

    const parsed = safeParseJson<{
      verdict: 'accepted' | 'partial' | 'rejected';
      newScore: number;
      explanation: string;
      adjustedFeedback: string;
    }>(interaction.output_text);

    if (!parsed) {
      res.status(502).json({ error: 'Chưa nhận được kết quả phúc khảo hợp lệ. Vui lòng thử lại.' });
      return;
    }

    const newScore = roundQuarter(Number(parsed.newScore), maxPoints);
    const verdict =
      parsed.verdict === 'accepted' || parsed.verdict === 'partial' || parsed.verdict === 'rejected'
        ? parsed.verdict
        : newScore > previousScore
          ? 'partial'
          : 'rejected';

    res.json({
      appeal: {
        id: `appeal-${Date.now()}`,
        timestamp: Date.now(),
        targetType,
        questionNumber,
        studentReason,
        previousScore,
        newScore,
        verdict,
        explanation: String(parsed.explanation || '').trim(),
        adjustedFeedback: String(parsed.adjustedFeedback || '').trim(),
      },
    });
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// ============================================================================
// VITE MIDDLEWARE (dev) / STATIC DIST (prod)
// ============================================================================
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
