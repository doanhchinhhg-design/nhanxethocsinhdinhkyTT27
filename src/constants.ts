import { Level } from './types';

export const QUICK_COMMENTS: Record<string, Record<Level, string[]>> = {
  'Chung': {
    'Tốt': [
      'Tiếp thu nhanh, chủ động thực hiện các nhiệm vụ học tập.',
      'Hoàn thành xuất sắc các nội dung học tập, có ý thức tự học cao.',
      'Nắm vững kiến thức môn học, vận dụng linh hoạt vào thực tiễn.',
      'Sáng tạo trong học tập, tích cực tham gia xây dựng bài.'
    ],
    'Đạt': [
      'Hoàn thành các yêu cầu cần đạt của môn học.',
      'Nắm được kiến thức cơ bản, biết vận dụng vào bài tập.',
      'Có ý thức học tập, hoàn thành các nhiệm vụ được giao.',
      'Biết cách xử lí các tình huống học tập đơn giản.'
    ],
    'Chưa hoàn thành': [
      'Cần tăng cường rèn luyện để đạt yêu cầu môn học.',
      'Tiếp thu bài còn chậm, cần chú ý hơn trong giờ học.',
      'Cần sự hỗ trợ của giáo viên để hoàn thành bài tập.',
      'Cần tập trung hơn và tích cực tham gia xây dựng bài.'
    ]
  },
  'Toán': {
    'Tốt': [
      'Tính toán thành thạo, giải quyết tốt các vấn đề toán học.',
      'Nắm vững bảng nhân chia, thực hiện phép tính chính xác.',
      'Có tư duy logic tốt, giải toán có lời văn mạch lạc.'
    ],
    'Đạt': [
      'Thực hiện được các phép tính cơ bản đúng quy trình.',
      'Nắm được các đơn vị đo lường đã học.',
      'Biết giải các bài toán đơn giản theo mẫu.'
    ],
    'Chưa hoàn thành': [
      'Kỹ năng tính toán còn chậm, hay nhầm lẫn.',
      'Chưa nắm vững các bảng tính, cần rèn luyện thêm.',
      'Cần chú ý hơn khi đọc và phân tích đề bài.'
    ]
  },
  'Tiếng Việt': {
    'Tốt': [
      'Đọc diễn cảm, hiểu sâu sắc nội dung bài đọc.',
      'Viết đúng quy trình, trình bày sạch đẹp và khoa học.',
      'Vốn từ phong phú, viết câu đúng ngữ pháp, sinh động.'
    ],
    'Đạt': [
      'Đọc to, rõ ràng, trả lời đúng các câu hỏi cơ bản.',
      'Chữ viết rõ ràng, đúng độ cao và khoảng cách.',
      'Biết cách đặt câu và sử dụng dấu câu cơ bản.'
    ],
    'Chưa hoàn thành': [
      'Tốc độ đọc còn chậm, hay phát âm sai.',
      'Chữ viết chưa đúng mẫu, trình bày chưa cẩn thận.',
      'Cần rèn luyện thêm về kỹ năng viết đoạn văn.'
    ]
  },
  'Tiếng Anh': {
    'Tốt': [
      'Phát âm chuẩn, giao tiếp tự tin bằng tiếng Anh.',
      'Nắm vững từ vựng và các cấu trúc câu đã học.',
      'Kỹ năng nghe và phản xạ ngôn ngữ rất tốt.'
    ],
    'Đạt': [
      'Thuộc từ vựng cơ bản, hiểu các câu lệnh đơn giản.',
      'Biết giới thiệu bản thân và gia đình bằng tiếng Anh.',
      'Hoàn thành các bài tập trong sách giáo khoa.'
    ],
    'Chưa hoàn thành': [
      'Vốn từ vựng còn hạn chế, phát âm chưa chính xác.',
      'Chưa tự tin khi nói, cần luyện tập giao tiếp nhiều hơn.',
      'Cần chú ý lắng nghe và nhắc lại theo giáo viên.'
    ]
  },
  'Âm nhạc': {
    'Tốt': [
      'Hát đúng giai điệu, biểu diễn tự tin và sáng tạo.',
      'Cảm thụ âm nhạc tốt, biết kết hợp vận động minh họa.',
      'Sử dụng thành thạo các nhạc cụ gõ đệm.'
    ],
    'Đạt': [
      'Thuộc lời ca, hát đúng cao độ và trường độ.',
      'Biết gõ đệm theo nhịp và phách của bài hát.',
      'Tích cực tham gia các hoạt động âm nhạc trong lớp.'
    ],
    'Chưa hoàn thành': [
      'Hát chưa đúng giai điệu, còn nhút nhát khi biểu diễn.',
      'Chưa biết cách gõ đệm theo nhạc, cần luyện tập thêm.',
      'Cần tập trung hơn khi học các nốt nhạc cơ bản.'
    ]
  },
  'Mĩ thuật': {
    'Tốt': [
      'Tạo sản phẩm thẩm mĩ đẹp, có ý tưởng độc đáo.',
      'Phối hợp màu sắc hài hòa, nét vẽ tự tin, sinh động.',
      'Biết cách sử dụng đa dạng các vật liệu tạo hình.'
    ],
    'Đạt': [
      'Sản phẩm hoàn thành đúng yêu cầu, màu sắc rõ ràng.',
      'Biết cách bố cục hình vẽ cân đối trên trang giấy.',
      'Có ý thức chuẩn bị đầy đủ đồ dùng học tập.'
    ],
    'Chưa hoàn thành': [
      'Nét vẽ còn yếu, chưa biết cách phối hợp màu sắc.',
      'Sản phẩm hoàn thành chậm, chưa đúng yêu cầu.',
      'Cần rèn luyện thêm kỹ năng quan sát và tạo hình.'
    ]
  }
};
