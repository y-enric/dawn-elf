// 한국어 / English / 中文 전환. 화면의 한국어를 그대로 두고, 보여 줄 때만 바꿉니다.
// 받는 사람 이름과 직접 쓴 편지는 번역하지 않습니다. 새 문구를 넣으면 아래 목록에도 추가하세요.
(() => {
  // [한국어, 영어, 중국어]
  const T = [
    ['오늘은 당신도 키 15cm 신입이에요. ', 'Tonight you are a 15cm rookie too. ', '今晚你也是身高15厘米的新人。'], ['오늘은 당신도 키 15cm 신입이에요.', 'Tonight you are a 15cm rookie too.', '今晚你也是身高15厘米的新人。'], ['저랑 같이 포장해요!', 'Wrap with me!', '和我一起包装吧！'],
    ['화면을 옆으로 밀어 보세요.', 'Slide the view sideways.', '左右滑动画面看看。'], ['화면을 옆으로 밀어 보세요. ', 'Slide the view sideways. ', '左右滑动画面看看。'], ['반짝이는 점을 누르면 제가 살짝 알려드릴게요.', 'Tap a sparkling dot and I will whisper about it.', '点一下闪闪的圆点，我悄悄告诉你。'],
    ['이미지로 저장', 'Save as image', '保存为图片'], ['엽서 저장', 'Save postcard', '保存明信片'], ['저장하기', 'Save', '保存'], ['닫기', 'Close', '关闭'], ['저장할 엽서', 'Postcard to save', '待保存的明信片'],
    ['이미지를 만들지 못했어요. 다시 눌러 주세요.', 'Could not make the image. Please try again.', '图片生成失败，请再点一次。'],
    ['가상 브랜드 · AI 이미지 · 실제로는 쓸 수 없는 예시 교환권', 'Fictional brand · AI images · Sample coupon, not redeemable', '虚构品牌 · AI图片 · 示例兑换券，实际不可使用'],
    ['앱 안 화면에서는 저장이 막힐 수 있어요. 안 되면 그림을 길게 누르거나, 크롬·삼성 인터넷·사파리에서 열어 주세요.', 'In-app browsers may block saving. If so, press and hold the picture, or open in Chrome, Samsung Internet or Safari.', '应用内浏览器可能无法保存。请长按图片，或用 Chrome、三星浏览器、Safari 打开。'],
    ['저장하기를 누른 뒤 이미지 저장을 고르면 사진에 들어가요. 그림을 길게 눌러도 돼요.', 'Tap Save, then choose Save Image to add it to Photos. You can also press and hold the picture.', '点保存后选择“存储图像”即可存入照片。也可以长按图片。'],
    ['저장하기를 누르면 다운로드에 저장되고 갤러리에서 볼 수 있어요. 안 되면 그림을 길게 눌러 주세요.', 'Tap Save to put it in Downloads, visible in your Gallery. If not, press and hold the picture.', '点保存后会存到下载文件夹，可在相册查看。不行的话请长按图片。'],
    ['저장하기를 누르면 다운로드 폴더에 저장돼요.', 'Click Save and it goes to your Downloads folder.', '点保存后会存到下载文件夹。'],
    // 공통
    ['(주)새벽요정 — 모두 잠든 밤, 선물은 만들어집니다', 'DAWN ELF CO. — While everyone sleeps, gifts get made', '黎明精灵公司 — 大家睡着时，礼物正在制作'],
    ['가상 브랜드 · AI 이미지 · 실제 판매와 결제는 하지 않아요', 'Fictional brand · AI images · No real sales or payments', '虚构品牌 · AI图片 · 不进行实际销售与支付'],
    ['(주)새벽요정', 'DAWN ELF CO.', '黎明精灵公司'],
    ['(주)새벽요정 · DAWN ELF CO.', 'DAWN ELF CO.', '黎明精灵公司 · DAWN ELF CO.'],
    ['이야기', 'Story', '故事'], ['작업실', 'Workshop', '工坊'], ['선물', 'Gifts', '礼物'], ['키트', 'Kit', '礼包'], ['야간근무', 'Night shift', '夜班'], ['룩북', 'Lookbook', '画册'],
    ['소리 켜기', 'Sound on', '打开声音'], ['소리 끄기', 'Sound off', '关闭声音'], ['메뉴', 'Menu', '菜单'],
    // 첫 화면
    ['모두 잠든 밤,', 'While you sleep,', '夜深人静时，'], ['선물은', 'gifts are', '礼物'], ['만들어집니다', 'being made', '正在诞生'],
    ['쉿, 다들 잠들었죠? 저는 새벽요정 야간조예요.', 'Shh, everyone asleep? I’m on the Dawn Elf night shift.', '嘘，大家都睡了吧？我是黎明精灵夜班组的。'],
    ['오늘은 당신도 키 15cm 신입이에요. 저랑 같이 포장해요!', 'Tonight you’re a 15cm rookie too. Wrap with me!', '今晚你也是身高15厘米的新人。和我一起包装吧！'],
    ['네, 출근할게요', 'Yes, clock me in', '好的，我来上班'], ['구경 먼저 할래요', 'Let me look first', '我先看看'],
    ['줄무늬 목도리를 두르고 지팡이 사탕과 소포를 든 종이 요정', 'Paper elf in a striped scarf holding a candy cane and a parcel', '围着条纹围巾、拿着拐杖糖和包裹的纸精灵'],
    // 이야기
    ['제 하루, 아니', 'Let me tell you', '听我讲讲我的'], ['제 하룻밤 들려드릴게요', 'about my night', '一个夜晚吧'],
    ['밤 11:00', '11:00 PM', '夜里 11:00'], ['저 이제 출근해요', 'Off to work', '我去上班啦'],
    ['당신이 불을 끄면 우리 공장 불이 켜져요. 앞치마 끈부터 꽉 묶고요. 안 그러면 끌려요, 바닥에.', 'When you switch off your lights, our factory switches on. First I tie my apron tight, or it drags on the floor.', '你关灯的时候，我们工厂的灯就亮了。先把围裙带子系紧，不然会拖到地上。'],
    ['새벽 2:30', '2:30 AM', '凌晨 2:30'], ['벨트가 또 저래요', 'The belt is at it again', '传送带又闹脾气了'],
    ['할아버지 벨트라 졸다가 갑자기 뛰어요. 저번엔 모자만 먼저 출고됐다니까요. 눈 크게 뜨세요!', 'It’s an old grandpa belt: it dozes, then bolts. Last time my hat shipped without me. Eyes open!', '这传送带年纪太大了，打着瞌睡会突然狂奔。上次连我的帽子都先发货了。眼睛睁大点！'],
    ['새벽 5:50', '5:50 AM', '凌晨 5:50'], ['와인인 줄 알았는데', 'I thought it was wine', '还以为是红酒'],
    ['우리는 그림자만 보고 담아요. 멋진 와인병이다 싶었는데 딸기청일 때도 있어요. 달콤하면 됐죠, 뭐.', 'We pack by silhouette alone. Sometimes a fine wine bottle turns out to be strawberry syrup. Sweet, so fine.', '我们只看影子装箱。以为是瓶好红酒，结果有时是草莓果酱露。反正甜甜的就行啦。'],
    ['“영차, 영차. 리본이 저보다 길어서 가끔 걸려 넘어져요. 그래도 오늘 마감 맞추려면 열심히 포장해야 해요!”', '“Heave-ho! The ribbon is longer than me, so I trip sometimes. Still, I have to wrap hard to make today’s deadline!”', '“嘿哟嘿哟。丝带比我还长，有时会绊倒。可是要赶上今天的截止时间，得努力包装！”'],
    // 작업실
    ['제 눈높이로 보면', 'From my height', '从我的高度看'], ['이렇게 커요', 'it’s this big', '竟然这么大'],
    ['화면을 옆으로 밀어 보세요. 반짝이는 점을 누르면 제가 살짝 알려드릴게요.', 'Slide the view sideways. Tap a twinkling dot and I’ll whisper about it.', '左右滑动画面。点一下闪亮的圆点，我悄悄告诉你。'],
    ['머그', 'Mug', '马克杯'], ['창문', 'Window', '窗户'], ['작업등', 'Lamp', '工作灯'], ['벨트', 'Belt', '传送带'], ['포장지', 'Wrapping', '包装纸'], ['도장', 'Stamp', '印章'],
    ['이 머그요? 저 어제 여기서 목욕했어요. 비밀이에요.', 'This mug? I took a bath in it yesterday. Keep it secret.', '这个杯子？我昨天在里面泡过澡，要替我保密哦。'],
    ['창밖이 파래지면 퇴근이에요. 제일 좋아하는 색!', 'When the window turns blue, the shift ends. My favorite color!', '窗外变蓝就下班啦。我最喜欢的颜色！'],
    ['이 불 켜는 게 막내 일이에요. 오늘은 당신이 막내!', 'Lighting this lamp is the rookie’s job. Today that’s you!', '开这盏灯是新人的活儿。今天的新人就是你！'],
    ['저 상자들 좀 보세요. 끝이… 안 보이네요. 하하.', 'Look at all those boxes. I can’t… see the end. Haha.', '看那些箱子，根本……看不到头。哈哈。'],
    ['이거 한 번 굴러가면 셋이 붙잡아야 해요. 건드리지 마세요!', 'Once this rolls, it takes three of us to stop it. Don’t touch!', '这个一滚起来要三个人才拉得住。别碰！'],
    ['출고 도장이에요. 두 손으로 쾅! 해야 찍혀요.', 'The shipping stamp. Both hands, BANG, or it won’t print.', '这是出货章。得双手用力“砰”地一盖，才印得上。'],
    ['작업실 파노라마. 좌우 화살표 키로 둘러보기', 'Workshop panorama. Use left and right arrow keys', '工坊全景，用左右方向键查看'], ['요정 눈높이에서 본 새벽 작업실', 'The dawn workshop from elf height', '精灵视角的凌晨工坊'],
    ['왼쪽으로 둘러보기', 'Look left', '向左看'], ['오른쪽으로 둘러보기', 'Look right', '向右看'],
    ['“아, 안 잤어요. 단추만 잠깐 쉰 거예요.”', '“I wasn’t asleep. Just resting my buttons.”', '“我没睡，只是让纽扣歇一会儿。”'],
    // 캘린더
    ['그림자만 보고 여는', 'Eight doors you open', '只看影子打开的'], ['여덟 개의 문', 'by silhouette', '八扇门'],
    ['문을 열면 후보 셋이 보여요. 하나에 마우스를 대면(휴대폰은 톡) 제가 자세히 알려드릴게요.', 'Open a door to see three candidates. Hover (or tap) one and I’ll tell you more.', '打开门会看到三件可能的礼物。把鼠标移上去（手机请轻点），我来详细介绍。'],
    ['뭐가 나올지는 저도 몰라요. 가격은 속에 든 물건마다 달라요.', 'Even I don’t know what you’ll get. Prices vary by item.', '会开出什么，我也不知道。价格因礼物而异。'],
    ['“쉬는 시간이에요. 눈사람 눈은 저처럼 짝짝이로 달아줬어요.”', '“Break time. I gave the snowman mismatched eyes, like mine.”', '“休息时间。我我给雪人也缝上了和我一样不成对的纽扣眼。”'],
    // 키트
    ['우리가 문 앞에', 'The box we leave', '我们放在门口的'], ['두고 가는 상자예요', 'at your door', '那只箱子'],
    ['“끈, 실링, 이름표. 풀기 아까운데요?”', '“Twine, seal, name tag. Too pretty to open?”', '“绳子、火漆、名牌。舍不得拆吧？”'],
    ['야간조', 'Night shift', '夜班组'], ['지급 키트', 'starter kit', '专属礼包'],
    ['제가 제일 아끼는 상자예요. 아직 진짜로 팔진 않아요.', 'My favorite box. It’s not actually for sale yet.', '这是我最宝贝的箱子。还没有真的开卖。'],
    ['“끈, 실링, 이름표. 순서 틀리면 선배 단추가 째려봐요.”', '“Twine, seal, tag. Wrong order and the seniors glare with their buttons.”', '“绳子、火漆、名牌。顺序错了，前辈的纽扣眼会瞪你。”'],
    ['“칸마다 하나씩! 낮잠 칸은 신청했다가 반려됐어요.”', '“One per slot! My request for a nap slot was rejected.”', '“一格放一样！我申请的午睡格被驳回了。”'],
    ['안에 뭐가 있냐면요', 'What’s inside', '里面有什么呢'], ['그림자 속 선물', 'A silhouette gift', '影子里的礼物'], ['끈으로 묶은 카드', 'Twine-tied cards', '绳子捆好的卡片'], ['요정 스티커', 'Elf stickers', '精灵贴纸'], ['야간조 사원증', 'Night shift ID', '夜班工作证'],
    ['“제 작업대예요. 어질러진 거 아니고 펼쳐 둔 거예요.”', '“My workbench. It’s not messy, it’s spread out.”', '“这是我的工作台。不是乱，是摊开放着。”'],
    ['“옷은 네 벌 중에 골라 입혀요. 저보다 옷이 많아요, 흥.”', '“Boxes get four outfits to choose from. More than I have, hmph.”', '“箱子有四套衣服可选。比我的衣服还多，哼。”'],
    // 게임
    ['자, 이제 같이', 'Now let’s work', '好了，现在一起'], ['야근해요', 'the night shift', '加夜班吧'],
    ['받는 사람 적고', 'Name who gets it', '填写收礼人'], ['벨트에서 골라 담고', 'Pick from the belt', '从传送带挑选'], ['정체 확인하고', 'See what it is', '揭晓答案'], ['링크로 보내요', 'Send a link', '发送链接'],
    ['작업 지시서, 채워 주세요', 'Fill in the work order', '请填写工作单'], ['보내는 사람', 'From', '送礼人'], ['내 이름', 'My name', '我的名字'], ['선물 받을 사람 수', 'How many people', '收礼人数'],
    ['준비됐어요, 벨트 돌려요!', 'Ready, start the belt!', '准备好了，开动传送带！'], ['작업대', 'Workbench', '工作台'],
    ['양옆에서 난쟁이 요정들이 포장 중인 작업실. 좌우로 끌어 둘러보세요', 'Elves wrapping on both sides. Drag left or right to look around', '两边精灵正在包装的工坊，左右拖动查看'],
    ['상자를 닫고 끈을 묶는 스톱모션', 'Stop motion of closing and tying the box', '合上箱子系绳的定格动画'], ['잠깐만요, 같이 묶어요…', 'Hold on, let’s tie it…', '等一下，一起系绳……'],
    ['다 담았어요, 장식하러 가기', 'Done picking, go decorate', '选好了，去装饰'],
    ['지나갈 때 톡 누르면 담겨요. 선물은 세 개까지, 두 개 이상 담으면 가끔(15%) 합쳐져요.', 'Tap as things pass. Up to three gifts; with two or more they sometimes (15%) fuse.', '经过时轻点即可装入。最多三件，两件以上时偶尔（15%）会合体。'],
    ['← 왼쪽 보기', '← Look left', '← 看左边'], ['오른쪽 보기 →', 'Look right →', '看右边 →'], ['카메라로 둘러보기', 'Look with camera', '用摄像头环视'], ['카메라 끄기', 'Camera off', '关闭摄像头'],
    ['카메라 영상은 이 기기 안에서만 처리하고 저장하거나 보내지 않아요. 카메라 없이 작업실을 끌어도 돼요.', 'Camera video stays on this device; nothing is saved or sent. You can also just drag the room.', '摄像头画面只在本设备处理，不保存也不发送。不开摄像头拖动画面也可以。'],
    ['그만하기', 'Quit', '退出'],
    ['고개를 천천히 좌우로 돌려 보세요.', 'Slowly turn your head left and right.', '请慢慢左右转头。'], ['얼굴이 보이지 않아요.', 'I can’t see a face.', '看不到脸。'], ['카메라를 껐어요.', 'Camera is off.', '摄像头已关闭。'],
    ['이 브라우저에서는 카메라를 쓸 수 없어요. 화면을 밀어 둘러보세요.', 'This browser can’t use the camera. Drag the view instead.', '此浏览器无法使用摄像头，请拖动画面查看。'], ['카메라를 준비하고 있어요…', 'Preparing the camera…', '正在准备摄像头……'], ['카메라를 켜지 못했어요. 화면을 밀어 둘러보세요.', 'Couldn’t start the camera. Drag the view instead.', '摄像头启动失败，请拖动画面查看。'],
    ['먼저 상자를 골라 주세요', 'First, pick a box', '先选一个箱子'], ['이제 그림자 하나, 느낌대로!', 'Now a silhouette. Trust your gut!', '现在凭感觉选一个影子！'], ['마지막이에요, 장식 부탁해요', 'Last step: a decoration', '最后一步，请选装饰'],
    ['벨트가 졸아요… 지금이에요', 'The belt is dozing… now!', '传送带打瞌睡了……就是现在'], ['딱 좋아요, 천천히 골라요', 'Just right, take your time', '正好，慢慢选'], ['어어, 빨라져요!', 'Whoa, speeding up!', '哎呀，变快了！'], ['으악 폭주! 아무거나 잡아요!', 'Runaway belt! Grab anything!', '失控啦！随便抓一个！'],
    // 상자와 장식
    ['빨간 상자', 'Red box', '红色盒子'], ['산타 양말', 'Santa stocking', '圣诞袜'], ['초록 가방', 'Green bag', '绿色手提袋'], ['소포 상자', 'Parcel box', '包裹盒'], ['왕 큰 상자', 'Giant box', '超大盒子'], ['콩알 상자', 'Tiny box', '迷你盒子'], ['모자 상자', 'Hat box', '帽盒'], ['체크 보따리', 'Plaid bundle', '格纹包袱'],
    ['빨간 끈', 'Red twine', '红绳'], ['별 씰', 'Star seal', '星星贴'], ['호랑가시', 'Holly', '冬青'], ['황동 방울', 'Brass bell', '黄铜铃铛'], ['지팡이 사탕', 'Candy cane', '拐杖糖'], ['솔방울', 'Pine cone', '松果'], ['단추 눈 쿠키', 'Button-eye cookie', '纽扣眼饼干'], ['꼬마 리스', 'Mini wreath', '迷你花环'],
    // 그림자
    ['긴 병', 'Tall bottle', '长瓶'], ['찰랑거려요', 'It sloshes', '晃起来有水声'], ['둥근 통', 'Round tin', '圆罐'], ['데굴 굴러가요', 'It rolls', '会咕噜噜滚'], ['납작 네모', 'Flat square', '扁方形'], ['바스락거려요', 'It rustles', '沙沙作响'], ['선 봉지', 'Standing bag', '自立袋'], ['달콤 고소한 냄새', 'Smells sweet and toasty', '香甜的味道'], ['동그란 돔', 'Round dome', '圆顶形'], ['폭신해 보여요', 'Looks fluffy', '看着软乎乎'], ['긴 막대', 'Long stick', '长条形'], ['요정 키의 두 배', 'Twice my height', '有两个我那么高'], ['말랑 덩어리', 'Squishy lump', '软团子'], ['안으면 포근할지도', 'Maybe huggable', '抱起来也许很暖'], ['작은 상자', 'Small box', '小盒子'], ['달그락', 'It clatters', '咔哒咔哒'],
    // 상품과 설명
    ['와인', 'Wine', '红酒'], ['딸기청', 'Strawberry syrup', '草莓果酱露'], ['디퓨저', 'Reed diffuser', '藤条香薰'], ['향초', 'Scented candle', '香薰蜡烛'], ['머그컵', 'Mug', '马克杯'], ['핸드크림', 'Hand cream', '护手霜'], ['초콜릿', 'Chocolate', '巧克力'], ['쿠키 틴', 'Cookie tin', '曲奇铁盒'], ['수면 안대', 'Sleep mask', '睡眠眼罩'], ['원두', 'Coffee beans', '咖啡豆'], ['수제 사탕', 'Handmade candy', '手工糖果'], ['견과 믹스', 'Mixed nuts', '混合坚果'],
    ['딸기 케이크', 'Strawberry cake', '草莓蛋糕'], ['무선 헤드폰', 'Wireless headphones', '无线耳机'], ['털모자', 'Knit beanie', '毛线帽'], ['접이식 우산', 'Folding umbrella', '折叠伞'], ['산타 코스프레 옷', 'Santa costume', '圣诞老人服装'], ['니트 목도리', 'Knit scarf', '针织围巾'], ['곰 인형', 'Teddy bear', '玩具熊'], ['왁뿌볼', 'Wax crack ball', '脆皮捏捏乐'], ['벨벳 쿠션', 'Velvet cushion', '丝绒抱枕'], ['립밤', 'Lip balm', '润唇膏'], ['충전식 손난로', 'Rechargeable hand warmer', '充电暖手宝'], ['털실 양말', 'Wool socks', '毛线袜'],
    ['눈 내리는 스노우볼', 'Snowy snow globe', '飘雪水晶球'], ['산타 곰', 'Santa bear', '圣诞老人小熊'], ['크리스마스 한 상 바구니', 'Christmas feast basket', '圣诞大餐礼篮'], ['별빛 랜턴', 'Starlight lantern', '星光灯笼'],
    ['어른들 저녁 식탁에 올리는 한 병이에요. 병 그림자를 보고 다들 제일 먼저 이걸 떠올려요.', 'A bottle for grown-up dinners. It’s everyone’s first guess for a bottle silhouette.', '大人晚餐桌上的一瓶。看到瓶子影子，大家最先想到它。'],
    ['따뜻한 물에 타면 딸기차, 우유에 타면 딸기우유예요. 와인인 줄 알았다면 향으로 위로해 드릴게요.', 'Strawberry tea with hot water, strawberry milk with milk. If you hoped for wine, enjoy the scent.', '冲热水是草莓茶，兑牛奶是草莓牛奶。本以为是红酒的话，就闻闻这香气吧。'],
    ['나무 막대를 꽂아 두면 방에 은은한 향이 퍼져요. 병 그림자라서 다들 마시는 건 줄 알아요. 마시면 안 돼요!', 'Reeds spread a gentle scent. People think it’s a drink. Do not drink!', '插上藤条，房间飘淡香。大家以为能喝。不能喝！'],
    ['불 켜면 방이 노랗게 따뜻해져요. 켜 두고 잠들면 안 돼요!', 'Light it and the room glows warm. Don’t fall asleep with it lit!', '点上后房间暖黄黄的。别点着睡着哦！'],
    ['따뜻한 걸 담으면 손까지 데워져요. 책상 위에서 매일 당신 생각이 날 거예요.', 'A warm drink warms your hands too. It will remind them of you every day.', '装上热饮，手也跟着暖起来。放在桌上，每天都会想起你。'],
    ['겨울 손이 거칠 때 꼭 필요해요. 저도 끈 묶고 나면 발라요.', 'A must for rough winter hands. I use it after tying twine.', '冬天手粗糙时必备。我系完绳子也会涂。'],
    ['한 칸씩 똑똑 잘라 먹어요. 나눠 먹으면 두 배로 맛있대요.', 'Snap off one square at a time. Sharing doubles the taste.', '一格一格掰着吃。听说分着吃加倍好吃。'],
    ['버터 쿠키가 칸칸이 가득해요. 다 먹고 남은 통도 쓸모 있어요.', 'Packed with butter cookies. The tin stays useful afterwards.', '满满一盒黄油曲奇。吃完的铁盒还能接着用。'],
    ['불 켜진 방에서도 꿀잠이에요. 늘 피곤한 친구에게 딱이에요.', 'Sound sleep even with the lights on. Perfect for a tired friend.', '开着灯也能睡得香。最适合总喊累的朋友。'],
    ['봉지를 열면 아침 냄새가 나요. 야근하는 사람에게 딱이에요.', 'Open the bag and it smells like morning. Perfect for night owls.', '打开袋子是早晨的味道。最适合加班的人。'],
    ['알록달록 한 봉지예요. 하나만 먹겠다고 하고 다섯 개 먹어요.', 'A colorful bagful. “Just one” becomes five.', '五彩的一袋。说只吃一颗，结果吃了五颗。'],
    ['책상에 두고 하나씩 집어 먹어요. 다람쥐가 부러워해요.', 'Keep it on your desk. Squirrels are jealous.', '放在桌上一颗颗吃。松鼠都羡慕。'],
    ['딸기가 올라간 크리스마스의 주인공이에요. 기울이지 말고 들어 주세요!', 'The strawberry star of Christmas. Carry it level!', '顶着草莓的圣诞主角。拿的时候别倾斜！'],
    ['큰맘 먹은 선물이에요. 귀가 폭신해지고 벨트 소리도 안 들려요.', 'A splurge gift. Cozy ears, no more belt noise.', '咬咬牙才舍得送的礼物。耳朵软绵绵的，连传送带的声音都听不见了。'],
    ['귀까지 폭 덮여요. 제 모자만큼은 아니지만 꽤 멋져요.', 'Covers your ears. Not as good as my hat, but nice.', '能盖住耳朵。比不上我的帽子，但也很棒。'],
    ['가방에 쏙 들어가요. 갑자기 눈비 오는 날 고마워할 거예요.', 'Slips into a bag. You’ll be grateful on a surprise snowy day.', '能塞进包里。突然下雨雪时会感谢它。'],
    ['입는 순간 오늘의 산타는 당신이에요. 수염은 각자 준비!', 'Put it on and you’re today’s Santa. Beard not included!', '一穿上你就是今天的圣诞老人。胡子请自备！'],
    ['목에 두르면 겨울바람이 무섭지 않아요. 제 목도리랑 짝꿍이에요.', 'Wrap it on and winter wind is no worry. A match for my scarf.', '围上它就不怕冬天的风了。和我的围巾是一对。'],
    ['안으면 말랑해요. 잠 안 오는 밤에 옆자리를 지켜 줘요.', 'Soft to hug. Keeps you company on sleepless nights.', '抱着软软的。睡不着的夜里陪着你。'],
    ['겉의 왁스를 와작 부수면 속은 말랑말랑해요. 한 번 시작하면 멈출 수가 없어요. 야근 선배들도 몰래 해요.', 'Crack the wax shell to find a squishy middle. You can’t stop. The senior elves do it secretly.', '咔嚓捏碎外面的蜡壳，里面软乎乎的。一玩就停不下来，夜班前辈们也偷偷在玩。'],
    ['보들보들한 빨간 쿠션에 별 하나. 어느 소파에나 잘 어울려요.', 'A soft red cushion with one star. Suits any sofa.', '柔软的红色抱枕配一颗星。放哪个沙发都合适。'],
    ['주머니에 쏙, 겨울 입술 지킴이예요.', 'Pocket-sized guardian of winter lips.', '放进口袋，冬天嘴唇的守护者。'],
    ['주머니에서 꼼지락, 손이 금방 따끈해져요. 출근길 필수품이에요.', 'Fidget with it in your pocket and your hands warm fast. A commute must.', '揣在口袋里捏一捏，手很快就暖了。上班路上必备。'],
    ['한 코 한 코 뜬 도톰한 양말이에요. 발가락이 겨울잠 자기 딱 좋아요.', 'Thick socks knit stitch by stitch. Perfect for toe hibernation.', '一针一针织的厚袜子。脚趾冬眠刚刚好。'],
    // 결과, 엽서, 결제, 링크
    ['두구두구… 당신이 담은 건요!', 'Drumroll… you packed!', '咚咚咚……你装的是！'], ['펑! 두 개가 합쳐졌어요!', 'Poof! Two fused into one!', '砰！两件合体了！'],
    ['15% 확률인데, 오늘 운 좋은 신입이네요.', 'A 15% chance. Lucky rookie!', '15%的概率，今天的新人运气真好。'], ['그림자 속 정체예요. 가격은 예시예요.', 'What was in the shadows. Prices are examples.', '影子的真面目揭晓啦。价格仅为示例。'],
    ['교환권 · 예시', 'Voucher · Sample', '兑换券 · 示例'], ['결제를 마치면 편지와 함께 가요. 실제로는 쓸 수 없어요.', 'Sent with your letter after checkout. Not usable in real life.', '付款后和信一起发出。实际不可使用。'],
    ['같이 보낼 편지', 'Your letter', '随礼信件'], ['고르느라 한참 걸렸어. 메리 크리스마스!', 'Took me ages to choose. Merry Christmas!', '挑了好久。圣诞快乐！'], ['직접 써 주세요. 200자까지, 비워 둬도 괜찮아요.', 'Write it yourself, up to 200 characters. Blank is fine too.', '请亲手写，最多200字，留空也可以。'],
    ['엽서 꾸미기', 'Decorate the card', '装饰明信片'], ['스티커를 누르면 붙어요. 끌어서 옮기고, 톡 누르면 떼요.', 'Tap a sticker to add it. Drag to move, tap to remove.', '点贴纸即可贴上。拖动移位，轻点撕下。'],
    ['종이색', 'Paper color', '纸张颜色'], ['크림색 종이', 'Cream paper', '米色纸'], ['분홍 종이', 'Pink paper', '粉色纸'], ['연두 종이', 'Green paper', '浅绿纸'],
    ['편지까지 담고 다음 사람!', 'Pack it all, next person!', '连信一起装好，下一位！'], ['편지까지 담고 결제하러 갈게요', 'Pack it all and check out', '连信一起装好，去结账'], ['좋아요, 이대로!', 'Looks good!', '就这样！'], ['한 번만 다시요', 'One redo, please', '再来一次'],
    ['계산서예요. 요정 손글씨는 아니에요', 'Your bill. Not in elf handwriting.', '账单来啦。不是精灵手写的。'], ['합계', 'Total', '合计'], ['가상 브랜드라 실제 결제는 하지 않아요. 카드 정보도 받지 않고, 금액은 예시예요.', 'Fictional brand: no real payment, no card details, example prices.', '虚构品牌，不实际收款，不收集银行卡信息，金额为示例。'],
    ['썰매 출발! 제가 잘 데려다줄게요', 'Sleigh away! I’ll deliver it safely', '雪橇出发！我一定稳稳送到'], ['소포를 싣고 날아가는 종이 썰매', 'Paper sleigh flying with parcels', '载着包裹飞行的纸雪橇'],
    ['다 실었어요! 링크는 한 명씩 전해 주세요', 'All loaded! Send each person their link', '都装好了！请把链接分别发给每个人'], ['지금은 내 컴퓨터 주소라 다른 사람은 열 수 없어요. 인터넷에 공개한 뒤 공유할 수 있어요.', 'This is a local address, so others can’t open it yet. Publish the site to share.', '这是本机地址，别人暂时打不开。网站公开后才能分享。'],
    ['처음부터 다시', 'Start over', '从头再来'], ['링크 복사', 'Copy link', '复制链接'], ['복사했어요', 'Copied', '已复制'], ['Ctrl+C를 눌러 주세요', 'Press Ctrl+C', '请按 Ctrl+C'], ['공유하기', 'Share', '分享'], ['받는 사람 화면 보기', 'See what they’ll see', '查看收礼人画面'],
    ['이름을 모두 적어 주세요.', 'Please fill in every name.', '请填写所有名字。'], ['선물 링크가 올바르지 않아요.', 'This gift link isn’t valid.', '礼物链接无效。'],
    // 룩북
    ['새벽의 기록,', 'The night’s log,', '凌晨记录，'], ['순서대로 보여드릴게요', 'in order', '按顺序给你看'],
    ['불 켰어요', 'Lights on', '开灯了'], ['다들 잠든 것 같아서 우리 공장 불을 켰어요. 스위치가 높아서 점프 일곱 번 했고요.', 'Everyone seemed asleep, so we lit the factory. The switch is high: seven jumps.', '大家好像睡了，我们就开了工厂的灯。开关太高，跳了七次。'],
    ['밤 11:30', '11:30 PM', '夜里 11:30'], ['전원 출근!', 'All hands in!', '全员到岗！'], ['옆자리 선배들이에요. 말은 없어도 손은 엄청 빨라요. 간식 앞에선 발도 빨라요.', 'My senior colleagues. Quiet, but fast hands. Fast feet too near snacks.', '这是旁边的前辈们。话不多，手超快。见到零食脚也快。'],
    ['새벽 0:20', '12:20 AM', '凌晨 0:20'], ['이거 받으세요', 'Here, take these', '这个给你'], ['사원증이랑 태그, 스티커예요. 잃어버리면 안 돼요. 저는 세 번 잃어버렸지만요.', 'ID, tags and stickers. Don’t lose them. I lost mine three times.', '工作证、吊牌和贴纸。别弄丢。我丢过三次。'],
    ['칸칸이 담고', 'Slot by slot', '一格格装好'], ['흔들리면 안 되니까 속지를 꼭꼭 채워요. 폭신해서 잠깐 누웠다가 같이 출고될 뻔했어요.', 'Pack the filler tight so nothing rattles. So comfy I nearly got shipped.', '怕晃动，要把填充纸塞紧。太软了，我躺了一下差点一起发货。'],
    ['새벽 3:40', '3:40 AM', '凌晨 3:40'], ['매듭 한 번', 'One knot', '打个结'], ['여기가 제일 중요해요. 받는 사람 생각하면서 꽉! …어, 제 목도리도 묶였네.', 'The key part: think of them and pull tight! …Oh, my scarf’s tied in.', '这步最重要。想着收礼人，系紧！……哎，我的围巾也系进去了。'],
    ['새벽 4:30', '4:30 AM', '凌晨 4:30'], ['포장 끝!', 'Wrapped!', '包好啦！'], ['이름표까지 달았어요. 제가 봐도 좀 잘했어요. 칭찬은 쿠키로 받을게요.', 'Name tag on. Pretty good work. Praise accepted in cookies.', '名牌也挂好了。我自己都觉得不错。夸奖请用饼干。'],
    ['새벽 5:20', '5:20 AM', '凌晨 5:20'], ['썰매 출발', 'Sleigh departs', '雪橇出发'], ['해 뜨기 전에 돌려면 서둘러야 해요. 꽉 잡아요! 모자는 제가 못 잡아 줘요.', 'Hurry to finish before sunrise. Hold on! I can’t catch your hat.', '要在日出前送完，得抓紧。抓稳！帽子我可帮不了。'],
    ['아침 5:50', '5:50 AM', '早上 5:50'], ['두고 갈게요', 'Leaving it here', '放这儿啦'], ['문 앞에 살짝 두고 저는 자러 가요. 일어나면 열어 보세요. 저 봤다는 말은 비밀!', 'I’ll leave it at your door and go to bed. Open it when you wake. You never saw me!', '我轻轻放在门口就去睡了。醒来打开看看。见过我这事要保密！'],
    // 받는 사람 화면과 바닥글
    ['상자를 톡 눌러 주세요. 저 여기서 기다릴게요.', 'Tap the box. I’ll wait right here.', '请轻点箱子。我在这儿等着。'], ['선물 열기', 'Open the gift', '打开礼物'],
    ['예시 교환권입니다. 실제 매장에서는 사용할 수 없어요.', 'Sample voucher. Not valid in any real store.', '示例兑换券，实体店不可使用。'], ['나도 포장해서 보내기', 'Wrap and send one too', '我也来包一份送出'],
    ['(주)새벽요정은 가상 브랜드입니다. 이미지는 AI로 만든 시안이며 실제 판매와 결제는 하지 않습니다.', 'DAWN ELF CO. is a fictional brand. Images are AI-made mockups; there are no real sales or payments.', '黎明精灵公司是虚构品牌。图片为AI生成的示意图，不进行实际销售与支付。'],
    ['입력한 이름은 서버에 저장되지 않고 선물 링크 안에만 담깁니다.', 'Names and letters are not stored on a server; they live only inside the gift link.', '输入的名字和信件不会存到服务器，只包含在礼物链接里。'],
    // 요정 반응
    ['으앗, 깜짝이야!', 'Whoa, you scared me!', '哇，吓我一跳！'], ['앗, 사장님인 줄 알았어요!', 'Oh, I thought you were the boss!', '啊，还以为是老板！'], ['간 떨어질 뻔! 요정 간은 콩알만 해요.', 'Nearly jumped out of my skin!', '吓死我了！精灵的胆子只有豆子那么大。'],
    ['음? 저 부르셨어요?', 'Hm? Did you call me?', '嗯？叫我吗？'], ['갸웃. 당신 혹시 산타예요?', 'Hmm. Are you Santa?', '嗯？你该不会是圣诞老人吧？'], ['왜요, 제 단추 삐뚤어졌어요?', 'What, is my button crooked?', '怎么了，我的纽扣歪了吗？'],
    ['간지러워요, 헤헤!', 'That tickles, hehe!', '好痒，嘿嘿！'], ['한 번 더 누르면 같이 야근이에요.', 'Tap again and you’re working overtime with me.', '再点一下就要陪我加班了。'], ['저 일하는 중이에요. 진짜로요!', 'I’m working. Really!', '我在干活呢，真的！'], ['걸어가는 요정', 'Walking elf', '走路的精灵'],
    // 사진 설명
    ['소포에 기대 졸다가 깜짝 깨는 요정', 'Elf dozing on a parcel and waking with a start', '靠着包裹打盹又惊醒的精灵'], ['짝짝이 단추 눈 눈사람을 만드는 요정', 'Elf building a snowman with mismatched button eyes', '堆纽扣眼雪人的精灵'], ['선물 썰매를 끌고 가는 요정', 'Elf pulling a gift sleigh', '拉礼物雪橇的精灵'],
    ['포장 과정 스톱모션', 'Wrapping stop motion', '包装过程定格动画'], ['상자에 선물을 담고 끈을 묶는 스톱모션', 'Stop motion of packing and tying', '装礼系绳的定格动画'], ['눈 내리는 밤의 종이 공장', 'Paper factory on a snowy night', '雪夜的纸工厂'], ['작업대에 앉아 포장하는 요정들', 'Elves wrapping at the table', '坐在工作台包装的精灵们'], ['태그, 상자, 사원증, 스티커, 봉투', 'Tags, box, ID, stickers, envelope', '吊牌、盒子、工作证、贴纸、信封'], ['칸칸이 선물이 담긴 상자', 'Box with gifts in slots', '分格装着礼物的箱子'], ['소포에 끈을 묶는 요정의 손', 'Elf hands tying a parcel', '给包裹系绳的精灵小手'], ['라벨과 끈, 실링을 두른 상자', 'Box with label, twine and seal', '带标签、绳子和火漆的箱子'], ['지붕 위를 나는 종이 썰매', 'Paper sleigh over rooftops', '飞过屋顶的纸雪橇'], ['눈 쌓인 문 앞의 소포', 'Parcel at a snowy door', '积雪门前的包裹'], ['새벽요정 엠블럼', 'Dawn Elf emblem', '黎明精灵徽章'],
    ['크레용으로 그리기', 'Draw with crayon', '用蜡笔画画'], ['크레용 색', 'Crayon colour', '蜡笔颜色'], ['드로잉 시작', 'Start drawing', '开始画画'], ['드로잉 종료', 'Stop drawing', '结束画画'], ['드로잉 시작을 누른 뒤, 위 엽서의 선물 위에서 끌어 그려요.', 'Press Start drawing, then drag over the gifts on the card above.', '点击开始画画后，在上方明信片的礼物上拖动即可画画。'],
    ['위 엽서의 선물 위에서 마우스를 누른 채 끌면 그려져요.', 'Hold the mouse button and drag to draw.', '按住鼠标拖动即可画画。'], ['그리기 도구', 'Drawing tools', '画笔工具'], ['잉크색', 'Ink color', '墨水颜色'], ['그림 칸', 'Drawing area', '画板'],
    ['연필', 'Pencil', '铅笔'], ['펜', 'Pen', '钢笔'], ['형광펜', 'Highlighter', '荧光笔'], ['크레용', 'Crayon', '蜡笔'], ['남색', 'Navy', '藏青色'], ['빨강', 'Red', '红色'], ['초록', 'Green', '绿色'], ['노랑', 'Yellow', '黄色'],
    ['한 획 지우기', 'Undo stroke', '撤销一笔'], ['모두 지우기', 'Clear all', '全部清除'], ['보낸 사람이 그린 그림', 'Drawing from the sender', '送礼人画的画'],
    ['크게 보기. 누르면 닫혀요', 'Enlarged view. Tap to close', '大图查看，点击关闭'],
    ['상자를 열고 구성품을 하나씩 꺼내 보여준 뒤 다시 담아 묶는 스톱모션', 'Stop motion of unpacking and repacking the box', '开箱逐件展示再装回系好的定格动画'],
    ['엠블럼 라벨과 빨간 끈, 실링, 태그를 두른 크라프트 상자', 'Kraft box with emblem label, red twine, seal and tag', '带徽章标签、红绳、火漆和吊牌的牛皮纸盒'],
    ['뚜껑을 연 상자 안에 병, 카드 묶음, 스티커, 사원증이 칸칸이 담긴 모습', 'Open box with bottle, cards, stickers and ID in slots', '打开的盒子里分格装着瓶子、卡片、贴纸和工作证'],
    ['펼친 상자 전개도, 라벨, 속지, 끈, 테이프, 태그, 실링, 카드', 'Flat box template, label, filler, twine, tape, tags, seal, cards', '盒子展开图、标签、填充纸、绳、胶带、吊牌、火漆、卡片'],
    ['여러 가지 포장 방식의 선물 상자', 'Gift boxes wrapped in different styles', '多种包装方式的礼盒'],
    ['(주)새벽요정 DAWN ELF CO. 워드마크', 'DAWN ELF CO. wordmark', '黎明精灵公司文字标志'],
    ['“매듭 살살… 어, 제 손가락!”', '“Gently with the knot… ow, my finger!”', '“结要轻轻打……哎，我的手指！”'],
    ['“끈은 옆에. 밟지 마세요, 제가 넘어져요.”', '“Twine to the side. Don’t step on it, I’ll trip.”', '“绳子放旁边。别踩，我会摔倒。”'],
    ['“뚜껑 영차! 저한텐 대문이에요.”', '“Up goes the lid! It’s a front gate to me.”', '“嘿哟掀盖子！对我来说是扇大门。”'],
    ['“짠! 칸칸이 방이 있어요. 제 방은 없고요.”', '“Ta-da! Little rooms everywhere. None for me.”', '“当当！一格一个房间。可没有我的。”'],
    ['“유리병 먼저. 마시면 안 돼요, 저도 참았어요.”', '“Glass bottle first. No drinking. I held back too.”', '“先拿玻璃瓶。不能喝，我也忍住了。”'],
    ['“카드 다섯 장. 한 장은 제 베개였어요.”', '“Five cards. One was my pillow.”', '“五张卡片。有一张当过我的枕头。”'],
    ['“스티커! 제 이마에 붙이기 없기.”', '“Stickers! Not on my forehead, please.”', '“贴纸！不许贴我额头上。”'],
    ['“야간조 사원증! 사진은 실물보다 잘 나왔어요.”', '“Night shift ID! The photo flatters me.”', '“夜班工作证！照片比本人好看。”'],
    ['“다 꺼냈다! …근데 어떻게 넣었더라?”', '“All out! …How did it go back in?”', '“全拿出来了！……原来是怎么放的？”'],
    ['“아, 기억났어요. 제자리, 제자리.”', '“Ah, I remember. Everything in its place.”', '“啊，想起来了。各归各位。”'],
    ['“뚜껑 쿵. 안에 저 없죠? 있어요, 여기.”', '“Lid, thump. I’m not inside, am I? Nope, here.”', '“盖子咚。我没在里面吧？在这儿呢。”'],
    ['“끈까지 꽉! 이번엔 제 발 안 묶었어요.”', '“Twine tied tight! Didn’t tie my foot this time.”', '“绳子系紧！这次没把脚绑进去。”'],
  ];

  // 이름이나 숫자가 섞인 문장
  const P = [
    [/^([\d,]+)원$/, (m) => `₩${m[1]}`, (m) => `${m[1]}韩元`],
    [/^([\d,]+)~([\d,]+)원$/, (m) => `₩${m[1]}–${m[2]}`, (m) => `${m[1]}~${m[2]}韩元`],
    [/^([\d,]+)원 결제하고 링크 받기$/, (m) => `Pay ₩${m[1]} and get links`, (m) => `支付${m[1]}韩元并获取链接`],
    [/^(\d+)번째 받는 사람$/, (m) => `Recipient ${m[1]}`, (m) => `第${m[1]}位收礼人`],
    [/^(\d+) \/ (\d+) 번째 선물 · (\d+)단계$/, (m) => `Gift ${m[1]} / ${m[2]} · Step ${m[3]}`, (m) => `第 ${m[1]} / ${m[2]} 份礼物 · 第${m[3]}步`],
    [/^(.+)에게 보낼 거예요\. (.+)$/, (m, f) => `For ${m[1]}. ${f(m[2])}`, (m, f) => `送给${m[1]}。${f(m[2])}`],
    [/^(\d+)개 담았어요\. 더 담아도 돼요 \(최대 (\d+)개\)$/, (m) => `${m[1]} packed. Add more if you like (max ${m[2]})`, (m) => `已装${m[1]}件，还可以再装（最多${m[2]}件）`],
    [/^(.+) 합체!$/, (m, f) => `${f(m[1])} fused!`, (m, f) => `${f(m[1])} 合体！`],
    [/^(.+) 그림자 · (.+) \(예시 가격\)$/, (m, f) => `${f(m[1])} silhouette · ${f(m[2])} (example price)`, (m, f) => `${f(m[1])}影子 · ${f(m[2])}（示例价格）`],
    [/^(.+) 그림자$/, (m, f) => `${f(m[1])} silhouette`, (m, f) => `${f(m[1])}影子`],
    [/^(.+)에게 — (.+) \((.+)\)$/, (m, f) => `To ${m[1]} — ${f(m[2])} (${f(m[3])})`, (m, f) => `给${m[1]} — ${f(m[2])}（${f(m[3])}）`],
    [/^(.+) 선물 링크$/, (m) => `Gift link for ${m[1]}`, (m) => `${m[1]}的礼物链接`],
    [/^(.+), 똑똑! 소포 왔어요$/, (m) => `Knock knock, ${m[1]}! A parcel for you`, (m) => `${m[1]}，咚咚！有你的包裹`],
    [/^(.+)에게 · (.+) 드림$/, (m) => `To ${m[1]} · From ${m[2]}`, (m) => `给${m[1]} · ${m[2]}赠`],
    [/^(.+)에게 · (.+)$/, (m, f) => `To ${m[1]} · ${f(m[2])}`, (m, f) => `给${m[1]} · ${f(m[2])}`],
    [/^(.+)님이 새벽에 직접 끈을 묶었어요\. 제가 옆에서 봤거든요\. 메리 크리스마스!$/, (m) => `${m[1]} tied this twine at dawn. I saw it myself. Merry Christmas!`, (m) => `这绳子是${m[1]}凌晨亲手系的，我在旁边看见了。圣诞快乐！`],
    [/^(.+) 스티커 붙이기$/, (m, f) => `Add ${f(m[1])} sticker`, (m, f) => `贴上${f(m[1])}贴纸`],
    [/^(.+) 스티커\. 끌어서 옮기고 누르면 떼요$/, (m, f) => `${f(m[1])} sticker. Drag to move, press to remove`, (m, f) => `${f(m[1])}贴纸，拖动移位，点击撕下`],
    [/^(.+)\. 크게 보기$/, (m, f) => `${f(m[1])}. Enlarge`, (m, f) => `${f(m[1])}，查看大图`],
    [/^(.+)\. 누르면 반응해요$/, (m, f) => `${f(m[1])}. Reacts when pressed`, (m, f) => `${f(m[1])}，点击有反应`],
    [/^(.+) · 합체 선물 당첨$/, (m, f) => `${f(m[1])} · Fusion gift!`, (m, f) => `${f(m[1])} · 抽中合体礼物`],
  ];

  const LANGS = { ko: 0, en: 1, zh: 2 };
  const dict = new Map(T.map((row) => [row[0], row]));
  let lang = 'ko';
  try { lang = localStorage.getItem('lang') in LANGS ? localStorage.getItem('lang') : 'ko'; } catch { /* 저장이 막힌 브라우저 */ }

  function tr(text) {
    if (lang === 'ko') return text;
    const key = text.replace(/\s+/g, ' ').trim();
    if (!/[가-힣]/.test(key)) return text;
    const at = LANGS[lang];
    const hit = dict.get(key);
    if (hit) return text.replace(text.trim(), () => hit[at]);
    for (const row of P) {
      const m = key.match(row[0]);
      if (m) return row[at](m, tr);
    }
    // "A + B", "A, B", "A · B" 처럼 이어 붙인 목록
    for (const sep of [' + ', ' · ', ', ']) {
      const parts = key.split(sep);
      if (parts.length > 1) {
        const out = parts.map(tr);
        if (out.some((p, i) => p !== parts[i])) return out.join(sep);
      }
    }
    return text;
  }

  const ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];
  const skip = (el) => !el || el.closest('script, style, [translate="no"]');
  const seen = new WeakMap(); // 노드마다 [원문, 바꾼 글]

  function textNode(node) {
    if (skip(node.parentElement)) return;
    const memo = seen.get(node);
    const source = memo && node.nodeValue === memo[1] ? memo[0] : node.nodeValue;
    const out = tr(source);
    seen.set(node, [source, out]);
    if (node.nodeValue !== out) node.nodeValue = out;
  }
  function attributes(el) {
    if (skip(el)) return;
    const memo = seen.get(el) || {};
    for (const name of ATTRS) {
      const now = el.getAttribute(name);
      if (now === null) continue;
      const source = memo[name] && now === memo[name][1] ? memo[name][0] : now;
      const out = tr(source);
      memo[name] = [source, out];
      if (now !== out) el.setAttribute(name, out);
    }
    seen.set(el, memo);
  }
  function walk(root) {
    if (root.nodeType === 3) return textNode(root);
    if (root.nodeType !== 1) return;
    attributes(root);
    root.childNodes.forEach(walk);
  }

  window.i18nText = (s) => tr(s);
  const title = document.title;
  const pick = document.createElement('select');
  pick.id = 'lang';
  pick.setAttribute('translate', 'no');
  pick.setAttribute('aria-label', 'Language / 언어 / 语言');
  [['ko', '한국어'], ['en', 'English'], ['zh', '中文']].forEach(([value, label]) => pick.append(new Option(label, value)));
  document.getElementById('mute').after(pick);

  function apply() {
    pick.value = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.title = tr(title);
    walk(document.body);
  }
  pick.onchange = () => {
    lang = pick.value;
    try { localStorage.setItem('lang', lang); } catch { /* 저장이 막혀도 이번 화면은 바뀝니다 */ }
    apply();
  };
  const alertKo = window.alert.bind(window);
  window.alert = (message) => alertKo(tr(String(message)));

  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') textNode(m.target);
      else if (m.type === 'attributes') attributes(m.target);
      else m.addedNodes.forEach(walk);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  apply();
})();
