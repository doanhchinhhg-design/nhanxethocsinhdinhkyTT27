import { GoogleGenAI, Type } from "@google/genai";
import { Level, AssessmentPeriod } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateComment(
  subject: string,
  level: Level,
  grade?: string,
  period?: AssessmentPeriod,
  previousComments: string[] = [],
  retries = 3
): Promise<string> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Bạn là chuyên gia giáo dục tiểu học. Hãy viết 01 lời nhận xét học sinh (tối đa 15 từ) cho môn ${subject}${grade ? ` khối ${grade}` : ""}.
    Thời điểm đánh giá: ${period || "Cuối năm học"}.
    Đánh giá theo Thông tư 27/2020/TT-BGDĐT và bám sát "Yêu cầu cần đạt" của Chương trình GDPT 2018.
    Mức độ: ${level}.
    
    Quy tắc:
    1. KHÔNG ghi tên học sinh, không xưng hô (Em/Con).
    2. Viết trực tiếp vào năng lực chuyên môn (VD: "Tính toán thành thạo, nắm vững bảng nhân chia.").
    3. Tránh trùng lặp với: ${previousComments.slice(-5).join("; ")}.
    4. Ngôn ngữ súc tích, chuẩn mực sư phạm.
    5. Nội dung nhận xét phải phù hợp với thời điểm ${period || "Cuối năm học"}.
    
    Chỉ trả về nội dung nhận xét.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text.trim();
  } catch (error: any) {
    if (retries > 0 && (error.status === 429 || error.code === 429)) {
      const delay = (4 - retries) * 2000;
      await new Promise(resolve => setTimeout(resolve, delay));
      return generateComment(subject, level, grade, period, previousComments, retries - 1);
    }
    console.error("Error generating comment:", error);
    return "Hoàn thành các yêu cầu cần đạt của môn học.";
  }
}

export async function generateBatchComments(
  subject: string,
  levels: Level[],
  grade?: string,
  period?: AssessmentPeriod,
  retries = 3
): Promise<string[]> {
  if (levels.length === 0) return [];
  
  const model = "gemini-3-flash-preview";
  
  // Group levels to ask for unique comments for each group
  const levelCounts = levels.reduce((acc, l) => {
    acc[l] = (acc[l] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const prompt = `
    Bạn là chuyên gia giáo dục tiểu học. Hãy tạo danh sách các lời nhận xét học sinh KHÁC NHAU (tối đa 15 từ/câu) cho môn ${subject}${grade ? ` khối ${grade}` : ""}.
    Thời điểm đánh giá: ${period || "Cuối năm học"}.
    Đánh giá theo Thông tư 27/2020/TT-BGDĐT.
    
    Yêu cầu số lượng nhận xét cho từng mức độ:
    ${Object.entries(levelCounts).map(([lvl, count]) => `- Mức độ "${lvl}": ${count} câu nhận xét độc nhất.`).join('\n')}
    
    Quy tắc QUAN TRỌNG:
    1. Mỗi câu nhận xét PHẢI là duy nhất, không được lặp lại ý tứ hay cấu trúc câu quá giống nhau.
    2. Sử dụng vốn từ phong phú (VD: thay vì luôn dùng "Hoàn thành tốt", hãy dùng "Nắm vững kiến thức", "Kỹ năng thực hành tốt", "Tiếp thu bài nhanh",...).
    3. KHÔNG ghi tên học sinh, không xưng hô (Em/Con).
    4. Viết trực tiếp vào năng lực chuyên môn.
    5. Trả về kết quả dưới dạng JSON array các object { "level": "...", "comment": "..." }.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              level: { type: Type.STRING },
              comment: { type: Type.STRING }
            },
            required: ["level", "comment"]
          }
        }
      }
    });

    const results = JSON.parse(response.text);
    
    // Map back to original order
    const commentPool: Record<string, string[]> = {};
    results.forEach((r: any) => {
      if (!commentPool[r.level]) commentPool[r.level] = [];
      commentPool[r.level].push(r.comment);
    });

    return levels.map(l => {
      const pool = commentPool[l];
      if (pool && pool.length > 0) {
        return pool.shift() || "Hoàn thành các yêu cầu cần đạt.";
      }
      return "Hoàn thành các yêu cầu cần đạt.";
    });

  } catch (error: any) {
    if (retries > 0 && (error.status === 429 || error.code === 429)) {
      const delay = (4 - retries) * 2000;
      await new Promise(resolve => setTimeout(resolve, delay));
      return generateBatchComments(subject, levels, grade, period, retries - 1);
    }
    console.error("Error generating batch comments:", error);
    return levels.map(() => "Hoàn thành các yêu cầu cần đạt.");
  }
}
