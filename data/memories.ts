export interface PolaroidMemory {
  id: string;
  date: string;
  title: string;
  /** Đường dẫn ảnh kỷ niệm */
  imageUrl: string;
  /** Câu chuyện kỷ niệm ở mặt sau tấm ảnh */
  backNote: string;
  /** Lời chúc ngọt ngào đi kèm từng kỷ niệm */
  wish: string;
  /** Loại hoa ép khô trang trí ở mặt sau */
  pressedFlower: "sophia" | "tana";
}

export interface KaraokeLine {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
}

export interface BlessingCard {
  id: string;
  tag: string;
  title: string;
  message: string;
}

export interface MediaConfig {
  /** Video hoạt ảnh cho màn Intro (ví dụ "/video/intro-bloom.mp4"). Để rỗng "" sẽ chạy hiệu ứng Canvas/SVG 60fps */
  introVideoUrl: string;
  /** Video hoạt ảnh nền dịu nhẹ chạy xuyên suốt (ví dụ "/video/garden-bokeh.mp4") */
  ambientVideoUrl: string;
  /** Độ mờ hòa trộn của video nền (0.15 .. 0.6) */
  videoOpacity: number;
  /** Ảnh chính hiển thị trên tâm đĩa than Hồi IV */
  introImageUrl: string;
  /** Ảnh chân dung đôi ở Phong bì 3D & trang kết Hồi V */
  secretBearImageUrl: string;
  /** File hoạt ảnh vector Lottie (.json / .lottie) cho hiệu ứng kim tuyến */
  lottieBurstUrl: string;
  /** Ảnh Dudu dẫn chuyện */
  narratorAvatarUrl: string;
}

export interface NarratorLine {
  badge: string;
  gifUrl: string;
  text: string;
}

export interface OpeningCinemaConfig {
  videoUrl: string;
  preTitle: string;
  preMessage: string;
  audioHint: string;
  startButtonLabel: string;
  finalQuote: string;
  captions: KaraokeLine[];
}

export interface MemoriesConfig {
  coupleTitle: string;
  anniversaryBadge: string;
  /**
   * Đường dẫn nhạc nền nhẹ nhàng (ví dụ "/audio/bgm.mp3").
   * Nếu để rỗng "", hệ thống sẽ tự phát giai điệu hộp nhạc êm dịu bằng Web Audio API.
   */
  bgmAudioUrl: string;
  media: MediaConfig;
  openingCinema: OpeningCinemaConfig;
  radio: {
    targetFrequency: number;
    minFrequency: number;
    maxFrequency: number;
    unit: string;
    stationName: string;
    tuningWhispers: [string, string, string];
    unlockedWish: string;
  };
  polaroids: PolaroidMemory[];
  deeptalk: {
    storyLead: string;
    questions: [string, string];
    moonWish: string;
  };
  voiceNote: {
    /**
     * Đặt file ghi âm thật vào `public/audio/voice-note.mp3` rồi đổi thành "/audio/voice-note.mp3".
     */
    audioUrl: string;
    durationSec: number;
    trackTitle: string;
    subtitles: KaraokeLine[];
  };
  blessingCards: BlessingCard[];
  narratorScripts: Record<number, NarratorLine>;
  cameoGifs: string[];
  cameoQuotes: string[];
  letter: {
    salutation: string;
    paragraphs: string[];
    closing: string;
    signature: string;
    dateStamp: string;
  };
}

export const MEMORIES: MemoriesConfig = {
  coupleTitle: "Vườn Hoa Ký Ức",
  anniversaryBadge: "04.2025 → ∞ • Tần Số 11.12",
  bgmAudioUrl: "",
  media: {
    introVideoUrl: "",
    ambientVideoUrl: "",
    videoOpacity: 0.36,
    introImageUrl: "/raw-memories/mem-081.jpg",
    secretBearImageUrl: "/raw-memories/mem-014.jpg",
    lottieBurstUrl: "/animations/pink-sparkle.json",
    narratorAvatarUrl: "/images/dudu-narrator.jpg",
  },

  openingCinema: {
    videoUrl: "/video/magenest-opening.mp4",
    preTitle: "Thước Phim Nhỏ 04 • 2025",
    preMessage:
      "Có một đoạn ký ức ngắn ghi lại cách hai đứa mình vô tình bước vào đời nhau...",
    audioHint: "Em bật nhỏ âm lượng lên chút nha, phim có tiếng đó ♥",
    startButtonLabel: "Chiếu Thước Phim Của Tụi Mình",
    finalQuote: "Và câu chuyện đẹp nhất của anh... mang tên em ♥",
    captions: [
      {
        id: 1,
        startSec: 0,
        endSec: 2.2,
        text: "Tháng 4/2025 ở Magenest... có một người mới bước vào cửa đã lọt vào ống kính chụp lén của ai đó...",
      },
      {
        id: 2,
        startSec: 2.2,
        endSec: 4.1,
        text: "Rồi những trò trả thù giấu chiếc dép hồng thật cao — ngố ơi là ngố mà lại vui nhất đời...",
      },
      {
        id: 3,
        startSec: 4.1,
        endSec: 6.1,
        text: "Từ cái ngày ngồi cạnh nhau lâu hơn một chút, những dòng tin nhắn cứ thế dài thêm...",
      },
      {
        id: 4,
        startSec: 6.1,
        endSec: 9.5,
        text: "Cảm ơn ly nước hôm ấy, và cảm ơn em vì đã ở lại bên anh đến tận bây giờ ♥",
      },
    ],
  },

  radio: {
    targetFrequency: 11.12,
    minFrequency: 8.0,
    maxFrequency: 15.0,
    unit: "MHz",
    stationName: "Đài Ký Ức • 11.12",
    tuningWhispers: [
      "Giữa những tần số lặng im, có một nhịp sóng quen thuộc đang chờ em tìm lại...",
      "Tiếng cười khẽ, những buổi tối ngồi cạnh nhau và ánh đèn vàng ấm đang dần rõ nét hơn...",
      "Bắt đúng tần số 11.12 MHz rồi — nhịp đập bình yên nhất của hai đứa mình.",
    ],
    unlockedWish:
      "Chúc cô gái của anh luôn giữ nụ cười rạng rỡ và ánh mắt dịu dàng ấy — hôm nay và thật nhiều năm sau nữa.",
  },

  polaroids: [
    {
      id: "polaroid-1",
      date: "Buổi Tối Quen",
      title: "Nụ cười tinh nghịch",
      imageUrl: "/raw-memories/mem-096.jpg",
      backNote:
        "Những buổi tối ngồi cạnh nhau trò chuyện rôm rả, chẳng cần điều gì cầu kỳ — chỉ cần nhìn thấy cái nháy mắt tinh nghịch ấy của em là mọi mệt mỏi đều tan biến.",
      wish: "Chúc em lúc nào cũng giữ mãi vẻ vô tư, đáng yêu như khoảnh khắc này.",
      pressedFlower: "sophia",
    },
    {
      id: "polaroid-2",
      date: "Ngày Nhí Nhố",
      title: "Những trò đùa bên nhau",
      imageUrl: "/raw-memories/mem-125.jpg",
      backNote:
        "Đeo cặp kính ngược, làm mặt xấu rồi cười nghiêng ngả trước camera — hóa ra những niềm vui giản dị nhất lại là lúc hai đứa thoải mái là chính mình nhất.",
      wish: "Mong tụi mình mãi giữ sự hồn nhiên, trêu nhau cả ngày mà vẫn thương nhau hết mực.",
      pressedFlower: "tana",
    },
    {
      id: "polaroid-3",
      date: "Biển Hoàng Hôn",
      title: "Chuyến đi chiều đầy gió",
      imageUrl: "/raw-memories/mem-106.jpg",
      backNote:
        "Đứng cạnh nhau trước biển chiều lộng gió và ánh hoàng hôn dịu nhẹ — khoảnh khắc ấy làm anh chỉ muốn thời gian trôi thật chậm để giữ mãi khung hình này.",
      wish: "Chúc hành trình phía trước của hai đứa còn đi qua thật nhiều vùng trời mới đầy ắp tiếng cười.",
      pressedFlower: "sophia",
    },
    {
      id: "polaroid-4",
      date: "Bữa Tối Ấm",
      title: "Ánh đèn & chuyện kể mãi",
      imageUrl: "/raw-memories/mem-011.jpg",
      backNote:
        "Ánh đèn vàng ấm áp, bàn tiệc ngập tràn hoa tươi và những câu chuyện kể mãi không hết — cảm ơn em vì đã biến những ngày bình thường nhất thành kỷ niệm khó quên.",
      wish: "Cảm ơn em đã bước vào và làm cuộc sống của anh trở nên ấm áp hơn mỗi ngày.",
      pressedFlower: "tana",
    },
  ],

  deeptalk: {
    storyLead:
      "Dưới ánh trăng dịu nhẹ, sợi chỉ hồng đang nối liền những điều bình yên nhất của tụi mình.",
    questions: [
      "Khoảnh khắc nào bên nhau làm em thấy bình yên và nhớ mãi nhất?",
      "Điều em muốn nhắn gửi cho tụi mình của 1 năm sau là gì?",
    ],
    moonWish:
      "Hai chiếc đèn hoa đăng sẽ mang câu trả lời của em bay lên bầu trời đêm.",
  },

  voiceNote: {
    /**
     * Đặt file ghi âm thật vào `public/audio/voice-note.mp3` rồi đổi thành "/audio/voice-note.mp3".
     */
    audioUrl: "",
    durationSec: 28,
    trackTitle: "Giai Điệu Của Tụi Mình",
    subtitles: [
      {
        id: 1,
        startSec: 0,
        endSec: 6.5,
        text: "Có những ngày trôi qua thật nhanh, nhưng từng tấm ảnh chụp vội cùng em vẫn luôn nằm gọn trong góc nhớ dịu dàng nhất của anh.",
      },
      {
        id: 2,
        startSec: 6.5,
        endSec: 13.5,
        text: "Từ những buổi tối ngồi cạnh nhau, những chuyến đi đầy gió biển cho đến những trò đùa ngô nghê chỉ hai đứa hiểu...",
      },
      {
        id: 3,
        startSec: 13.5,
        endSec: 21,
        text: "Cảm ơn em vì đã luôn kiên nhẫn, lắng nghe và chọn đi cùng anh qua từng ngày bình dị như thế.",
      },
      {
        id: 4,
        startSec: 21,
        endSec: 28,
        text: "Mười đóa hoa vừa đánh thức giai điệu này, và khu vườn vẫn dành riêng cho em thêm 3 đóa hoa để mở phong bì kỷ niệm phía trước đấy!",
      },
    ],
  },

  blessingCards: [
    {
      id: "wish-1",
      tag: "Lời Chúc Bình Yên",
      title: "Mãi hồn nhiên bên anh",
      message:
        "Chúc cô gái của anh mỗi ngày đều nhẹ nhàng, vui vẻ và luôn được làm chính mình khi ở cạnh anh.",
    },
    {
      id: "wish-2",
      tag: "Lời Chúc Ngọt Ngào",
      title: "Thật nhiều điều dịu dàng",
      message:
        "Chúc tình cảm của tụi mình luôn ấm áp, chân thành và đủ bao dung để đi qua mọi chặng đường sắp tới.",
    },
    {
      id: "wish-3",
      tag: "Lời Chúc Tương Lai",
      title: "Đi hết thật nhiều chuyến đi",
      message:
        "Chúc cho mọi chuyến đi mới, mọi buổi hoàng hôn và mọi cột mốc sau này của anh đều có em ngồi kế bên.",
    },
  ],

  narratorScripts: {
    1: {
      badge: "Dudu dẫn chuyện • Hồi I",
      gifUrl: "/gifs/dudu-bubu-peek.gif",
      text: "Chào em! Chiếc đài kỷ niệm đang chờ em xoay nhẹ về đúng tần số 11.12 MHz đó! Xoay thử xem thanh âm nào đang đợi nha~",
    },
    2: {
      badge: "Dudu dẫn chuyện • Hồi II",
      gifUrl: "/gifs/bubu-dudu-cute.gif",
      text: "Lớp sương hồng đang phủ kín 4 mảnh ký ức của hai đứa rồi! Em lấy tay chà nhẹ lên lớp sương để lau sạch và lật đọc từng bức ảnh nha!",
    },
    3: {
      badge: "Dudu dẫn chuyện • Hồi III",
      gifUrl: "/gifs/bubu-dudu-love.gif",
      text: "Dưới ánh trăng hôm nay có 2 câu hỏi nhỏ muốn lắng nghe lòng em nè. Viết đôi dòng thật lòng rồi tụi mình cùng thả đèn hoa đăng lên trời nhé!",
    },
    4: {
      badge: "Dudu dẫn chuyện • Hồi IV",
      gifUrl: "/gifs/bubu-dudu-hug.gif",
      text: "Giữ tay vào bông hoa hồng Sophia 3 giây để truyền hơi ấm đánh thức đĩa nhạc kỷ niệm nha! Nghe xong còn có bất ngờ 3 đóa hoa chờ em đó~",
    },
    5: {
      badge: "Dudu dẫn chuyện • Hồi V",
      gifUrl: "/gifs/bubu-dudu-happy.gif",
      text: "Em giữ lại được 3 đóa hoa phép thuật rồi nè! Chạm phá dấu sáp trái tim để mở Phong Bì 3D xem bức thư anh viết riêng cho em nha!",
    },
  },

  cameoGifs: [
    "/gifs/bubu-bike.gif",
    "/gifs/bubu-dudu-cute.gif",
    "/gifs/bubu-dudu-dance.gif",
    "/gifs/bubu-dudu-happy.gif",
    "/gifs/bubu-dudu-hug.gif",
    "/gifs/bubu-dudu-love.gif",
    "/gifs/bubu-dudu-walk.gif",
    "/gifs/dudu-bubu-peek.gif",
    "/gifs/dudu-duck-run.gif",
  ],

  cameoQuotes: [
    "Hôm nay cười nhiều nha 💕",
    "Nhớ em lắm đó ✨",
    "Đi thêm nhiều chuyến nữa nhé 🌸",
    "Bình yên bên nhau 🌷",
    "Cảm ơn em đã đến ♥",
    "Thương em nhất luôn 💫",
  ],

  letter: {
    salutation: "Gửi em — người thương của anh,",
    paragraphs: [
      "Ngồi nhìn lại hơn một trăm tấm ảnh và đoạn phim nhỏ của hai đứa, anh nhận ra điều quý giá nhất chẳng phải điều gì quá lớn lao, mà là cảm giác bình yên mỗi khi có em bên cạnh.",
      "Từ những ngày đầu mới quen còn nhiều ngại ngùng, qua những buổi tối ngồi trò chuyện quên giờ, những lần trêu nhau cười nghiêng ngả cho đến những chuyến đi lộng gió — tất cả đều trở thành ký ức đẹp mà anh luôn muốn cất giữ thật kỹ.",
      "Cảm ơn em vì đã đến, đã luôn dịu dàng lắng nghe và đồng hành cùng anh qua từng khoảnh khắc bình dị nhất. Có em ở bên, ngay cả những ngày bình thường nhất cũng trở nên đáng nhớ.",
      "Mong rằng chặng đường phía trước của tụi mình sẽ còn thêm thật nhiều bức ảnh, thật nhiều chuyến đi và thật nhiều tiếng cười như thế nữa.",
    ],
    closing: "Thương em rất nhiều,",
    signature: "Anh",
    dateStamp: "11.12 • Kỷ Niệm Của Tụi Mình",
  },
};
