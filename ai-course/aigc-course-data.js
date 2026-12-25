/* 六类作品入口、视频案例与课堂素材。在线视频使用发布平台播放器。 */
window.AIGC_COURSE_DATA = {
  "types": [
    {
      "id": "manga",
      "title": "AI 漫剧",
      "description": "用漫画、动画等画面讲剧情，练习角色、故事推进与对白。",
      "focus": "故事推进、角色一致性、对白与镜头",
      "caseId": "case-manga-animation"
    },
    {
      "id": "live-drama",
      "title": "AI 真人短剧",
      "description": "以 AI 仿真人画面为主的剧情短片，练习人物关系与行动。",
      "focus": "人物表演、动作与镜头连续性",
      "caseId": "case-realistic-drama"
    },
    {
      "id": "tvc",
      "title": "TVC 创意广告",
      "description": "围绕品牌或产品制作广告片，用创意画面表达核心信息。",
      "focus": "核心信息、产品表现、品牌记忆",
      "caseId": "case-milk-tvc"
    },
    {
      "id": "promo",
      "title": "AI 宣传片",
      "description": "介绍组织、活动、地方或项目，组织资料与视觉表达。",
      "focus": "展示重点、事实依据、信息组织",
      "caseId": "case-beijing-promo"
    },
    {
      "id": "education",
      "title": "AI 科普与教学视频",
      "description": "把知识或方法讲清楚，让画面、旁白与示例相互配合。",
      "focus": "准确解释、视觉示例、声音与字幕",
      "caseId": "case-kids-education"
    },
    {
      "id": "mv",
      "title": "AI 音乐 MV",
      "description": "用画面表达音乐和情绪，组织意象、转场与节奏。",
      "focus": "音乐段落、视觉意象、剪辑节奏",
      "caseId": "case-vidu-mv"
    }
  ],
  "cases": [
    {
      "id": "case-suspense-prison",
      "title": "悬疑压迫镜头",
      "description": "适合拆解背后视角、低饱和环境、人物受控关系和紧张氛围的建立方式。",
      "src": "assets/aigc-course/videos/case-suspense-prison.mp4",
      "poster": "assets/aigc-course/posters/case-suspense-prison.jpg",
      "tags": [
        "悬疑",
        "压迫感",
        "叙事镜头"
      ],
      "observations": {
        "story": "人物正在关注什么？哪些信息暂时没有给观众看？",
        "image": "观察视线方向、人物前后关系、色调与空间是否形成紧张感。",
        "edit": "观察对白、字幕与镜头切换怎样控制信息出现的时机。"
      },
      "categories": [
        "live-drama"
      ],
      "publisher": "课堂提供素材",
      "aiNote": "课堂镜头参考，观察方法后再应用到自己的作品。"
    },
    {
      "id": "case-romance-sunset",
      "title": "情绪光影表达",
      "description": "适合观察柔光、逆光、服装质感和人物内心情绪如何通过画面传递。",
      "src": "assets/aigc-course/videos/case-romance-sunset.mp4",
      "poster": "assets/aigc-course/posters/case-romance-sunset.jpg",
      "tags": [
        "柔光",
        "浪漫氛围",
        "角色情绪"
      ],
      "observations": {
        "story": "没有明确对白时，你从哪些动作和表情判断情绪？",
        "image": "观察逆光、暖色、服装质感和景深如何共同表达氛围。",
        "edit": "镜头停留多久？声音与停顿是否给情绪留下空间？"
      },
      "categories": [
        "live-drama"
      ],
      "publisher": "课堂提供素材",
      "aiNote": "课堂镜头参考，观察方法后再应用到自己的作品。"
    },
    {
      "id": "case-sci-fi-battle",
      "title": "高概念大战场",
      "description": "适合说明机甲、废墟、大场面和世界观视觉资产如何制造第一眼冲击。",
      "src": "assets/aigc-course/videos/case-sci-fi-battle.mp4",
      "poster": "assets/aigc-course/posters/case-sci-fi-battle.jpg",
      "tags": [
        "科幻",
        "大场面",
        "世界观"
      ],
      "observations": {
        "story": "机甲与环境传递了什么冲突？观众能否快速判断空间关系？",
        "image": "观察主体体积、废墟、光效和前后景如何建立世界观。",
        "edit": "大场面与细节镜头怎样交替？节奏变化是否服务动作？"
      },
      "categories": [
        "manga"
      ],
      "publisher": "课堂提供素材",
      "aiNote": "课堂镜头参考，观察方法后再应用到自己的作品。"
    },
    {
      "id": "case-kids-education",
      "title": "少儿教育场景",
      "description": "适合展示AI视频不只做漫剧，也能扩展到知识科普、儿童英语和品牌内容。",
      "src": "assets/aigc-course/videos/case-kids-education.mp4",
      "poster": "assets/aigc-course/posters/case-kids-education.jpg",
      "tags": [
        "教育科普",
        "少儿内容",
        "应用场景"
      ],
      "observations": {
        "story": "这段内容希望孩子学会什么？动作是否对应台词？",
        "image": "观察角色、道具和环境是否帮助理解教学内容。",
        "edit": "观察字幕、声音与重复动作如何配合；信息是否来得及看清？"
      },
      "categories": [
        "education"
      ],
      "publisher": "课堂提供素材",
      "aiNote": "课堂镜头参考，观察方法后再应用到自己的作品。"
    },
    {
      "id": "case-fantasy-duel",
      "title": "环绕运镜与人物对峙",
      "description": "镜头围绕角色持续旋转，以低角度英雄构图、前后景视差和快速背景位移放大人物气场，让静态对峙获得强烈动势。",
      "src": "assets/aigc-course/videos/case-fantasy-duel.mp4",
      "poster": "assets/aigc-course/posters/case-fantasy-duel.jpg",
      "tags": [
        "环绕运镜",
        "英雄构图",
        "视差动势"
      ],
      "observations": {
        "story": "人物在对峙还是行动？运镜改变了你对人物的感受吗？",
        "image": "观察环绕时的前后景视差、视角变化与人物稳定性。",
        "edit": "运动镜头从哪里开始、在哪里结束？切换是否保留动作方向？"
      },
      "categories": [
        "live-drama"
      ],
      "publisher": "课堂提供素材",
      "aiNote": "课堂镜头参考，观察方法后再应用到自己的作品。"
    },
    {
      "id": "case-wasteland-chase",
      "title": "废土机械追逐",
      "description": "从大全景建立威胁，再用奔跑、追击与机械细节切换，形成清晰的动作节拍和空间方向。",
      "src": "assets/aigc-course/videos/case-wasteland-chase.mp4",
      "poster": "assets/aigc-course/posters/case-wasteland-chase.jpg",
      "tags": [
        "废土世界",
        "追逐节拍",
        "空间关系"
      ],
      "observations": {
        "story": "谁在追、谁在逃？你能否理解危险来自哪里？",
        "image": "观察远景、角色奔跑与机械细节是否交代空间和威胁。",
        "edit": "观察镜头切换的节拍与方向，是否帮助理解追逐关系。"
      },
      "categories": [
        "manga"
      ],
      "publisher": "课堂提供素材",
      "aiNote": "课堂镜头参考，观察方法后再应用到自己的作品。"
    },
    {
      "id": "case-cyber-wasteland-combat",
      "title": "机械角色连续动作",
      "description": "重点观察攻击、倒地、起身与群像登场之间的动作衔接，判断角色和场景资产是否保持稳定。",
      "src": "assets/aigc-course/videos/case-cyber-wasteland-combat.mp4",
      "poster": "assets/aigc-course/posters/case-cyber-wasteland-combat.jpg",
      "tags": [
        "动作连续性",
        "机械角色",
        "群像调度"
      ],
      "observations": {
        "story": "连续动作怎样推进冲突？人物登场是否容易辨认？",
        "image": "观察攻击、倒地、起身时的外貌、服装、道具和场景是否一致。",
        "edit": "检查动作衔接、镜头顺序与停顿，是否形成可理解的行动过程。"
      },
      "categories": [
        "manga"
      ],
      "publisher": "课堂提供素材",
      "aiNote": "课堂镜头参考，观察方法后再应用到自己的作品。"
    },
    {
      "id": "case-realistic-drama",
      "title": "AI 仿真人剧情样片",
      "description": "以接近真人摄影的画面组织人物、动作与场景，观察外貌和镜头连续性。",
      "src": "assets/aigc-course/videos/realistic-demo.mp4",
      "poster": "assets/aigc-course/types/type-realistic.png",
      "categories": [
        "live-drama"
      ],
      "tags": [
        "仿真人",
        "人物表演",
        "连续性"
      ],
      "publisher": "课堂提供素材",
      "observations": {
        "story": "人物希望做什么？情境、对白与动作如何推进内容？",
        "image": "观察脸部、服装、光线与动作是否保持连续。",
        "edit": "对白、动作和反应镜头怎样配合，哪些镜头可以缩短？"
      }
    },
    {
      "id": "case-milk-tvc",
      "title": "用 AI 制作一部高品质牛奶广告",
      "description": "创作者围绕牛奶组织自然意象、产品画面与品牌落点，作为广告结构练习。",
      "embed": "https://player.bilibili.com/player.html?bvid=BV1FgpYzNEPK&page=1&autoplay=0",
      "sourceUrl": "https://www.bilibili.com/video/BV1FgpYzNEPK/",
      "categories": [
        "tvc"
      ],
      "tags": [
        "产品广告",
        "创意表达",
        "品牌落点"
      ],
      "publisher": "拓甲AI智影",
      "aiNote": "发布者声明利用 AI 技术制作；本例为创作者广告练习，非品牌正式广告。",
      "observations": {
        "story": "先确定核心信息，再观察创意意象怎样与产品关联。",
        "image": "哪些是环境意象，哪些是产品特写？两者怎样保持风格一致？",
        "edit": "产品什么时候出现？节奏、声音与结尾怎样形成记忆点？"
      }
    },
    {
      "id": "case-beijing-promo",
      "title": "中轴线上的北京文化：创新文化",
      "description": "城市文化主题 AIGC 宣传作品，观察文化意象、空间与章节如何组织。",
      "embed": "https://player.bilibili.com/player.html?bvid=BV1RQ8bzNEv1&page=1&autoplay=0",
      "sourceUrl": "https://www.bilibili.com/video/BV1RQ8bzNEv1/",
      "evidenceUrl": "https://www.bcu.edu.cn/hwdx/info/1332/2024.htm",
      "categories": [
        "promo"
      ],
      "tags": [
        "城市文化",
        "文旅",
        "主题表达"
      ],
      "publisher": "李宗衡DIR",
      "aiNote": "原发布页与北京城市学院官方介绍标明 AIGC 创作。生成画面用于创意表达，不作为地标现状的事实凭据。",
      "observations": {
        "story": "影片围绕什么主题组织内容？哪些章节共同解释这个主题？",
        "image": "地标与文化意象怎样结合？生成画面怎样服务介绍对象？",
        "edit": "旁白、音乐与段落切换怎样组织信息，结尾怎样回到主题？"
      }
    },
    {
      "id": "case-vidu-mv",
      "title": "你笑着喝可乐：当高原碰上迪斯科",
      "description": "AI 音乐 MV，观察音乐、人物、场景意象和剪辑节奏的配合。",
      "embed": "https://player.bilibili.com/player.html?bvid=BV1QqF6zJEqX&page=1&autoplay=0",
      "sourceUrl": "https://www.bilibili.com/video/BV1QqF6zJEqX/",
      "categories": [
        "mv"
      ],
      "tags": [
        "音乐MV",
        "情绪",
        "节奏"
      ],
      "publisher": "Vidu-AI",
      "aiNote": "发布页声明使用人工智能合成技术，并列出创作团队。本例按音乐 MV 分类。",
      "observations": {
        "story": "音乐与情绪怎样组织段落？画面是否必须讲完整剧情？",
        "image": "哪些人物和视觉意象反复出现，怎样保持整体风格？",
        "edit": "观察切镜、动作与音乐节拍，哪些变化对应音乐段落？"
      }
    },
    {
      "id": "case-manga-animation",
      "title": "云隐录 10：这狗又乱跑",
      "description": "原创 AI 漫剧系列片段，观察动画人物、剧情动作与对白的配合。",
      "categories": [
        "manga"
      ],
      "tags": [
        "AI 漫剧",
        "动画剧情",
        "国漫"
      ],
      "publisher": "青瓜蛋丶",
      "observations": {
        "story": "哪些画面交代情境，哪些动作推动故事？",
        "image": "观察角色外观、画风和场景如何保持连续。",
        "edit": "对白、音乐、切镜怎样配合故事推进？"
      },
      "aiNote": "创作者标为原创 AI 漫剧；视频原页含 AI 生成内容声明。",
      "embed": "https://player.bilibili.com/player.html?bvid=BV1zr5j6nEvB&page=1&autoplay=0",
      "sourceUrl": "https://www.bilibili.com/video/BV1zr5j6nEvB/"
    },
    {
      "id": "case-realistic-scifi",
      "title": "科幻仿真人表现参考",
      "description": "原课程的科幻剧情片段，观察仿真人外貌、动作和场景连续性。",
      "src": "assets/aigc-course/videos/manga-animation-demo.mp4",
      "categories": [
        "live-drama"
      ],
      "tags": [
        "仿真人",
        "科幻",
        "剧情镜头"
      ],
      "publisher": "课堂提供素材",
      "observations": {
        "story": "镜头怎样通过人物行动交代关系与情境？",
        "image": "仿真人外貌、服装、环境和道具是否保持连续？",
        "edit": "观察对白、动作与切镜怎样共同推进剧情。"
      },
      "aiNote": "按实际画面作为仿真人视觉参考；本例用于课堂观察，不作为动画漫剧的类型示范。"
    }
  ],
  "quiz": [
    {
      "id": "visual-01",
      "section": "视觉风格与审美判断",
      "question": "如果一张图具备以下特征：低饱和蓝绿色调、强烈明暗对比、人物半张脸隐藏在阴影中、雨夜街道、霓虹反光、整体有悬疑感。它更接近哪种视觉风格？",
      "type": "single",
      "options": [
        {
          "id": "A",
          "text": "日系清新插画风"
        },
        {
          "id": "B",
          "text": "黑色电影 / 新黑色电影风格"
        },
        {
          "id": "C",
          "text": "扁平商务插画风"
        },
        {
          "id": "D",
          "text": "中式水墨风"
        }
      ],
      "answer": [
        "B"
      ],
      "reason": "低饱和、强明暗、雨夜、阴影和悬疑感是黑色电影与新黑色电影非常典型的视觉组合。"
    },
    {
      "id": "visual-02",
      "section": "视觉风格与审美判断",
      "question": "以下哪组关键词，更能明确一张用于品牌传播的视觉海报的要求？",
      "type": "single",
      "options": [
        {
          "id": "A",
          "text": "好看、高清、大气、精致、漂亮"
        },
        {
          "id": "B",
          "text": "主视觉明确、品牌色统一、留白克制、层级清晰、视觉焦点突出"
        },
        {
          "id": "C",
          "text": "人很多、元素很多、颜色丰富、背景复杂"
        },
        {
          "id": "D",
          "text": "超现实、梦幻、随机、夸张、越多越好"
        }
      ],
      "answer": [
        "B"
      ],
      "reason": "商业视觉不只是漂亮，还要能传递信息。主视觉、品牌色、留白、层级和焦点决定了画面是否能服务传播。"
    },
    {
      "id": "visual-03",
      "section": "视觉风格与审美判断",
      "question": "如果你要判断一组AI角色图是否“风格统一”，应该重点看哪些维度？",
      "type": "multiple",
      "options": [
        {
          "id": "A",
          "text": "人物脸型、五官比例是否稳定"
        },
        {
          "id": "B",
          "text": "光影与画面质感是否属于同一视觉设定"
        },
        {
          "id": "C",
          "text": "服装材质、色彩体系是否统一"
        },
        {
          "id": "D",
          "text": "每张图的背景越不一样越好"
        },
        {
          "id": "E",
          "text": "线条、渲染方式、画面精细度是否接近"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "E"
      ],
      "reason": "角色是否稳定、服装与色彩是否一致、渲染方式是否接近，是常见检查项。场景和光线可以随剧情变化，但要保持合理连续。"
    },
    {
      "id": "visual-04",
      "section": "构图、光影与画面层级",
      "question": "一张人物海报里，人物很好看，但画面显得“乱、没有重点”。最可能需要优先调整什么？",
      "type": "single",
      "options": [
        {
          "id": "A",
          "text": "继续提高画质"
        },
        {
          "id": "B",
          "text": "增加更多装饰元素"
        },
        {
          "id": "C",
          "text": "明确视觉焦点，减少干扰元素，调整明暗和前中后景层级"
        },
        {
          "id": "D",
          "text": "把人物换成更帅/更美的角色"
        }
      ],
      "answer": [
        "C"
      ],
      "reason": "画面乱通常不是清晰度问题，而是焦点、干扰元素、明暗关系和空间层级没有被组织好。"
    },
    {
      "id": "visual-05",
      "section": "构图、光影与画面层级",
      "question": "以下哪种构图，更容易表达“角色孤独、渺小、被环境压迫”？",
      "type": "single",
      "options": [
        {
          "id": "A",
          "text": "大特写，脸占满画面"
        },
        {
          "id": "B",
          "text": "远景，人物很小，周围环境巨大且留有大量空间"
        },
        {
          "id": "C",
          "text": "半身近景，背景虚化"
        },
        {
          "id": "D",
          "text": "正面证件照构图"
        }
      ],
      "answer": [
        "B"
      ],
      "reason": "远景中的小人物与大环境形成体量反差，可以帮助表达孤独或压迫；实际效果还取决于光线、动作、声音和前后文。"
    },
    {
      "id": "visual-06",
      "section": "构图、光影与画面层级",
      "question": "想把“电影感”拆成具体画面要求，以下哪些描述可以作为可选项？",
      "type": "multiple",
      "options": [
        {
          "id": "A",
          "text": "浅景深"
        },
        {
          "id": "B",
          "text": "体积光"
        },
        {
          "id": "C",
          "text": "边缘轮廓光"
        },
        {
          "id": "D",
          "text": "随便加一句“电影感”"
        },
        {
          "id": "E",
          "text": "低角度构图"
        },
        {
          "id": "F",
          "text": "冷暖对比色调"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "E",
        "F"
      ],
      "reason": "景深、光线、构图角度和色调是可描述、可比较的画面条件。按镜头目的选择，不必在每张图中全部叠加。"
    },
    {
      "id": "visual-07",
      "section": "景别、镜头与叙事功能",
      "question": "在一段AI短片开头，需要让观众知道“故事发生在哪里、人物和环境是什么关系”，最适合优先使用哪种镜头？",
      "type": "single",
      "options": [
        {
          "id": "A",
          "text": "大特写"
        },
        {
          "id": "B",
          "text": "建立镜头 / 远景 / 全景"
        },
        {
          "id": "C",
          "text": "手部特写"
        },
        {
          "id": "D",
          "text": "快速闪回镜头"
        }
      ],
      "answer": [
        "B"
      ],
      "reason": "建立镜头可以交代地点、空间关系和故事语境；根据叙事需要，也可以稍后再交代环境。"
    },
    {
      "id": "visual-08",
      "section": "景别、镜头与叙事功能",
      "question": "角色听到一个秘密后，表面镇定，但内心受到冲击。你会优先设计哪种镜头组合？",
      "type": "single",
      "options": [
        {
          "id": "A",
          "text": "远景展示大环境，然后直接切下一个场景"
        },
        {
          "id": "B",
          "text": "中近景保持克制，随后缓慢推近到特写，突出眼神变化"
        },
        {
          "id": "C",
          "text": "一直使用航拍镜头"
        },
        {
          "id": "D",
          "text": "快速旋转镜头展示房间全貌"
        }
      ],
      "answer": [
        "B"
      ],
      "reason": "中近景到特写的推近能把外在克制和内心冲击逐步放大，眼神变化会成为情绪落点。"
    },
    {
      "id": "visual-09",
      "section": "景别、镜头与叙事功能",
      "question": "想从局部画面退到更大的空间，逐渐揭示人物周围环境，应优先选择哪种镜头运动？",
      "type": "single",
      "options": [
        {
          "id": "A",
          "text": "推镜头"
        },
        {
          "id": "B",
          "text": "拉镜头"
        },
        {
          "id": "C",
          "text": "摇镜头"
        },
        {
          "id": "D",
          "text": "移镜头"
        }
      ],
      "answer": [
        "B"
      ],
      "reason": "拉镜头使观看范围逐渐扩大，可以从人物局部揭示环境或关系；画面内容与镜头结束位置仍需明确安排。"
    },
    {
      "id": "visual-10",
      "section": "景别、镜头与叙事功能",
      "question": "下面哪组镜头设计更适合表现“人物正在被跟踪，气氛紧张”？",
      "type": "single",
      "options": [
        {
          "id": "A",
          "text": "稳定正面中景，人物对镜头微笑"
        },
        {
          "id": "B",
          "text": "低角度大全景，色彩明亮，节奏舒缓"
        },
        {
          "id": "C",
          "text": "手持感跟拍、背后视角、浅景深、偶尔切到观察者视角"
        },
        {
          "id": "D",
          "text": "固定远景，人物站在画面中央不动"
        }
      ],
      "answer": [
        "C"
      ],
      "reason": "手持跟拍、背后视角和观察者视角会制造不稳定与被窥视感，浅景深也能增加紧张的不确定性。"
    },
    {
      "id": "visual-11",
      "section": "AI提示词与分镜表达",
      "question": "以下哪条提示词更适合生成“可用于AI漫剧分镜”的画面？",
      "type": "single",
      "options": [
        {
          "id": "A",
          "text": "一个女孩，很漂亮，画得高级一点"
        },
        {
          "id": "B",
          "text": "女主站在废弃地铁站入口，半身近景，右手握着旧车票，表情紧张但克制，冷蓝色灯光，背景有模糊人影，电影感构图，适合悬疑漫剧分镜"
        },
        {
          "id": "C",
          "text": "画面好看，氛围强，高清"
        },
        {
          "id": "D",
          "text": "做一个很有感觉的场景"
        }
      ],
      "answer": [
        "B"
      ],
      "reason": "可用分镜提示词要明确角色、场景、动作、表情、情绪、光影、构图和用途，而不是泛泛形容。"
    },
    {
      "id": "visual-12",
      "section": "AI提示词与分镜表达",
      "question": "如果AI生成的角色每一张都不像同一个人，最应该优先补充什么？",
      "type": "multiple",
      "options": [
        {
          "id": "A",
          "text": "固定角色设定：年龄、脸型、发型、瞳色、服装、标志性配饰"
        },
        {
          "id": "B",
          "text": "固定画风和渲染方式"
        },
        {
          "id": "C",
          "text": "使用角色参考图或统一角色描述"
        },
        {
          "id": "D",
          "text": "每次换一种完全不同的关键词"
        },
        {
          "id": "E",
          "text": "若工具支持，补充不希望改变的发型、服装、年龄等约束"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "E"
      ],
      "reason": "先固定角色设定和画风，再配合参考图与工具支持的约束，有助于减少漂移；仍需逐张检查和筛选。"
    },
    {
      "id": "visual-13",
      "section": "AI提示词与分镜表达",
      "question": "如果你要把一句话“他终于发现自己被骗了”拆成3个分镜，哪种拆法更有镜头意识？",
      "type": "single",
      "options": [
        {
          "id": "A",
          "text": "直接画一个人生气"
        },
        {
          "id": "B",
          "text": "第1镜：他看到账单细节；第2镜：手指停住，表情僵住；第3镜：缓慢推近眼神，背景声音消失"
        },
        {
          "id": "C",
          "text": "画一个人站着，再画一个人坐着，再画一个人走路"
        },
        {
          "id": "D",
          "text": "生成三张好看的图即可"
        }
      ],
      "answer": [
        "B"
      ],
      "reason": "好的分镜会把抽象剧情拆成信息发现、身体反应和情绪递进，而不是只画一个结果。"
    },
    {
      "id": "visual-14",
      "section": "看图识别视觉风格",
      "question": "观察这张雨夜街道人物图，它最接近哪种视觉风格？",
      "type": "single",
      "image": "assets/aigc-course/quiz/style-neo-noir.png",
      "imageAlt": "雨夜街道中的人物，低饱和蓝绿色调，半张脸藏在阴影中。",
      "options": [
        {
          "id": "A",
          "text": "日系清新插画风"
        },
        {
          "id": "B",
          "text": "黑色电影 / 新黑色电影风格"
        },
        {
          "id": "C",
          "text": "扁平商务插画风"
        },
        {
          "id": "D",
          "text": "儿童绘本风"
        }
      ],
      "answer": [
        "B"
      ],
      "reason": "画面里的雨夜、霓虹反光、强明暗对比、半脸阴影和悬疑氛围，都是黑色电影 / 新黑色电影风格的典型识别点。"
    },
    {
      "id": "visual-15",
      "section": "看图识别视觉风格",
      "question": "观察这张明亮站台少女图，它更接近哪种视觉风格？",
      "type": "single",
      "image": "assets/aigc-course/quiz/style-japanese-fresh.png",
      "imageAlt": "夏日站台上的少女，明亮天空、柔和色彩和清爽空气感。",
      "options": [
        {
          "id": "A",
          "text": "日系清新插画风"
        },
        {
          "id": "B",
          "text": "赛博朋克霓虹风"
        },
        {
          "id": "C",
          "text": "暗黑哥特风"
        },
        {
          "id": "D",
          "text": "黑色电影风格"
        }
      ],
      "answer": [
        "A"
      ],
      "reason": "柔和日光、低对比、干净线条、清透天空和青春日常场景，明显更接近日系清新插画风。"
    },
    {
      "id": "visual-16",
      "section": "看图识别视觉风格",
      "question": "观察这张山水与侠客图，它最符合哪种视觉风格？",
      "type": "single",
      "image": "assets/aigc-course/quiz/style-chinese-ink.png",
      "imageAlt": "水墨山水中的侠客、松树、远山和大量留白。",
      "options": [
        {
          "id": "A",
          "text": "中式水墨风"
        },
        {
          "id": "B",
          "text": "欧美超级英雄漫画风"
        },
        {
          "id": "C",
          "text": "扁平商务插画风"
        },
        {
          "id": "D",
          "text": "复古像素风"
        }
      ],
      "answer": [
        "A"
      ],
      "reason": "这张图使用黑白墨色、山水层叠、松树、留白和写意笔触，核心语言属于中式水墨风。"
    },
    {
      "id": "visual-17",
      "section": "看图识别视觉风格",
      "question": "观察这张办公室会议图，它更接近哪种视觉风格？",
      "type": "single",
      "image": "assets/aigc-course/quiz/style-flat-business.png",
      "imageAlt": "办公室团队围绕数据图表讨论，蓝绿配色、形状简洁。",
      "options": [
        {
          "id": "A",
          "text": "黑色电影风格"
        },
        {
          "id": "B",
          "text": "中式水墨风"
        },
        {
          "id": "C",
          "text": "扁平商务插画风"
        },
        {
          "id": "D",
          "text": "厚涂奇幻概念设计"
        }
      ],
      "answer": [
        "C"
      ],
      "reason": "简化人物、几何形状、干净背景、低纹理和蓝绿品牌色，是典型的扁平商务插画风。"
    }
  ],
  "references": [
    {
      "title": "WaytoAGI · 视觉风格学习资料",
      "url": "https://waytoagi.feishu.cn/wiki/OAvZwo9daioOH5ksQSpcmawsnye"
    },
    {
      "title": "分镜与镜头语言课程",
      "url": "https://my.feishu.cn/wiki/H1m8wGHsNiY2UhkbK86caDvqnzh"
    },
    {
      "title": "人物形象参考",
      "url": "https://www.pinterest.com/search/pins/?q=IP"
    },
    {
      "title": "场景参考",
      "url": "https://www.pinterest.com/search/pins/?q=%E5%9C%BA%E6%99%AF"
    },
    {
      "title": "道具资产参考",
      "url": "https://www.pinterest.com/search/pins/?q=%E6%BC%AB%E5%89%A7%E9%81%93%E5%85%B7%E8%B5%84%E4%BA%A7"
    },
    {
      "title": "美术风格参考",
      "url": "https://www.pinterest.com/search/pins/?q=%E6%BC%AB%E5%89%A7%E7%BE%8E%E6%9C%AF%E9%A3%8E%E6%A0%BC"
    }
  ],
  "referenceImages": [
    {
      "id": "shots",
      "title": "景别参考",
      "description": "对照远、全、中、近、特，选择适合交代环境、动作或细节的景别。",
      "image": "assets/aigc-course/references/shot-reference.png"
    },
    {
      "id": "consistency",
      "title": "角色一致性参考",
      "description": "检查脸型、发型、服装、标志性配饰和画风；光线与动作可随剧情改变。",
      "image": "assets/aigc-course/references/character-consistency.png"
    },
    {
      "id": "director",
      "title": "镜头表达参考",
      "description": "把抽象情绪转成具体的景别、动作、视线与镜头变化。",
      "image": "assets/aigc-course/references/director-thinking.png"
    }
  ],
  "demos": {
    "realistic": {
      "title": "AI 仿真人课堂样片",
      "src": "assets/aigc-course/videos/realistic-demo.mp4"
    },
    "imageToVideo": {
      "title": "从图片到视频的小样",
      "src": "assets/aigc-course/videos/image-to-video-demo.mp4"
    }
  }
};
