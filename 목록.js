// 논문 교육자료 목록. 00_목록.html이 이 파일을 읽어서 보여준다.
//
// 새 논문: 배열 맨 아래에 { ... } 하나 추가.
// 같은 논문 개정: 그 항목 versions 끝에 새 파일 이름 추가 (마지막이 최신으로 열림).
// 파일은 folder 안에 있어야 한다.
//
// tags는 네 축으로 나눠서 넣는다. 축마다 화면에서 다르게 보이고, 눌러서 겹쳐 거를 수 있다.
//   gene   유전자·경로·분자    PHGDH, CXCL5, MYC, EMT, serine 대사
//   method 방법·설계          single-cell, 공간전사체, long-read, 항암 전후
//   sample 시료               사람, 마우스, 오가노이드, PDX
//   site   부위               원발, 간전이, 림프절
// 비워둬도 된다. 없는 축은 생략.
//
// 방법론 논문(도구 비교·벤치마크)은 method에 "방법론 논문"을 붙인다.
// 그 태그 하나로 생물학 논문과 갈라 볼 수 있다. 생물학 논문에는 붙이지 않는다.
window.PAPERS = [
  {
    added: "2026-10-02",
    year: 2024,
    journal: "Molecular Cancer",
    author: "Park",
    title: "원발과 간전이 암세포는 single-cell로 보면 뭐가 다른가",
    summary: "짝지은 원발·간전이 조직을 single-cell로 비교. 암세포 상태 4개, basal-like 22%와 임상 결과, 클론 진화, 면역 환경까지.",
    tags: {
      gene: ["EMT", "basal-like"],
      method: ["single-cell", "클론 진화", "짝지은 조직"],
      sample: ["사람"],
      site: ["원발", "간전이"]
    },
    doi: "10.1186/s12943-024-02003-0",
    folder: "2024_MolCancer_Park_원발vs간전이_singlecell",
    versions: ["Park2024_교과서.html"],
    session: "wC2tcBvTV5x4opVT"
  },
  {
    added: "2026-11-06",
    year: 2026,
    journal: "Nature",
    author: "Ganguly",      // 제1저자. Yamamoto·Kimmelman은 교신저자 (폴더 이름은 그대로 둠)
    title: "간세포가 serine을 대줘서 PDAC 간전이가 자란다",
    summary: "PHGDH가 없어 serine을 못 만드는 PDAC(약 40%)가 CXCL5를 뿜어 간세포 CXCR2를 켜고, 간세포가 PHGDH를 올려 serine을 공급한다. CXCR2 억제제와 serine·glycine 제한식을 같이 쓰면 간전이가 줄고 생존이 길어진다.",
    tags: {
      gene: ["PHGDH", "CXCL5", "CXCR2", "FOXO3A", "serine 대사"],
      method: ["마우스 모델", "동위원소 추적", "치료 실험"],
      sample: ["마우스"],
      site: ["간전이"]
    },
    doi: "10.1038/s41586-026-11051-z",
    folder: "2026_Nature_Yamamoto_간세포serine_간전이",
    versions: ["Nature2026_PDAC간전이_간세포serine_교과서.html", "Nature2026_PDAC간전이_간세포serine_교과서_v2.html"],
    session: "pqVdL9J0QE4UMCpv"
  },
  {
    added: "2026-11-06",
    year: 2026,
    journal: "Nature Genetics",
    author: "Kalfakakou",
    title: "bulk로는 안 보이는 종양 안의 clone 이질성",
    summary: "single-cell과 공간 데이터로 clone을 추적해, 한 clone에만 있는 변이가 bulk에서 사라지는 걸 보여준다. 항암 전후 짝 6쌍 포함. MYC와 classical→basal 전환.",
    tags: {
      gene: ["MYC", "basal-like"],
      method: ["single-cell", "공간전사체", "항암 전후"],
      sample: ["사람"],
      site: ["원발"]
    },
    doi: "10.1038/s41588-026-02779-5",
    folder: "2026_NatGenet_Kalfakakou_clone이질성",
    versions: ["NatGenet2026_PDAC_clone이질성_교과서.html"],
    session: "aSURgo8Lj9SI9jJz"
  },

  // 아래 세 편은 방법론 논문이다. transcript 정량과 junction 기반 비율이
  // 어긋나는 문제를 판정하려고 같이 읽었다.
  {
    added: "2026-11-09",
    year: 2026,
    journal: "Nature Communications",
    author: "Wang",   // 제1저자 Duo Wang. 교신 Rui Zhang
    title: "splicing은 isoform 수준까지만 믿을 수 있다",
    summary: "Quartet·MAQC 참조물질을 42개 실험실 207개 파이프라인에 통과시켜 채점했다. 참값은 long-read로 세웠다. isoform 수준은 최적 조합에서 PCC 0.79인데 AS event 수준은 0.41로 반 토막. 도구 간 ΔPSI 일치도는 MX와 AF/AL에서 가장 낮다. 그런데 isoform 정량에서는 RSEM이 잘한 쪽으로 꼽힌다 — 수준에 따라 답이 갈린다.",
    tags: {
      method: ["방법론 논문", "벤치마크", "alternative splicing", "isoform 정량", "short-read"],
      sample: ["참조물질", "세포주"]
    },
    doi: "10.1038/s41467-026-76380-z",
    folder: "2026_NatCommun_Wang_AS정량_벤치마크",
    versions: ["NatCommun2026_AS정량벤치마크_교과서.html"]
  },
  {
    added: "2026-11-09",
    year: 2021,
    journal: "BMC Bioinformatics",
    author: "Sarantopoulou",   // 제1저자. 마지막 저자 Gregory R. Grant
    title: "isoform 정량 도구는 단순 대조군을 크게 이기지 못한다",
    summary: "kallisto·Salmon·RSEM·Cufflinks·HTSeq·featureCounts에 일부러 넣은 단순 기준선(NRP)까지 일곱 개를 정답 아는 시뮬레이션으로 쟀다. 이상적 데이터에서는 잘 맞지만 현실적 조건에서는 단순 대조군과 대등하다. 오차를 가르는 건 transcript 길이와 서열 복잡도이고 isoform 개수는 덜 중요했다. 정확도는 시뮬레이션으로만 쟀다.",
    tags: {
      method: ["방법론 논문", "벤치마크", "isoform 정량", "시뮬레이션", "short-read"],
      sample: ["마우스"]
    },
    doi: "10.1186/s12859-021-04198-1",
    folder: "2021_BMCBioinfo_Sarantopoulou_isoform정량비교",
    versions: ["BMCBioinfo2021_isoform정량비교_교과서.html"]
  },
  {
    added: "2026-11-09",
    year: 2026,
    journal: "Bioinformatics",
    author: "Lim",   // 제1저자 Tian-Yeh Lim. 교신 Ari J. Firestone (Calico)
    title: "TE를 제대로 세려면 유전자와 같은 EM에 넣어야 한다",
    summary: "Telescope는 exon과 겹치는 1.1%의 TE locus에 TE 신호의 43%를 몰아준다. MAJEC는 유전자 transcript와 TE locus를 한 EM에서 경쟁시켜 5%로 줄인다. 주목적은 TE 정량이고 isoform 정확도 개선은 그 수단 — 저자가 Salmon·RSEM보다 크게 낫지는 않다고 직접 밝힌다. subset isoform과 말단 차이를 다루는 기계장치가 alternative first exon 문제에 그대로 걸린다.",
    tags: {
      gene: ["transposable element"],
      method: ["방법론 논문", "isoform 정량", "splice junction", "EM 정량", "도구 개발"]
    },
    doi: "10.1093/bioinformatics/btag737",
    folder: "2026_Bioinformatics_Lim_MAJEC",
    versions: ["Bioinformatics2026_MAJEC_교과서.html"]
  },

  // 저널 클럽용. 내 분야가 아니라 배경 장을 두 배로 깔았고,
  // 마지막 장이 "내 연구와의 연결" 대신 "발표할 때 짚을 것"이다.
  {
    added: "2026-11-13",
    year: 2026,
    journal: "Nature Medicine",
    author: "Shen",   // 제1저자 Wanxiang Shen. 교신 Marinka Zitnik (Harvard)
    title: "면역항암제가 들을 환자를 AI로 고를 수 있나",
    summary: "16개 코호트 1,133명으로 개념 병목 모델을 학습해 암종·치료제를 가로질러 반응을 예측한다. 같은 234명에서 TMB·PD-L1과 직접 붙였고 생존 분리는 HR 4.37 대 1.67로 앞선다. 다만 외부 검증 코호트가 하나도 없고 모든 평가가 같은 1,133명의 재분할이며, decision curve에서는 저자들도 TMB와 \"similar\"라고 쓴다.",
    tags: {
      gene: ["PD-1", "PD-L1", "CTLA-4"],
      method: ["방법론 논문", "기계학습", "반응 예측", "다기관 코호트", "저널 클럽"],
      sample: ["사람"]
    },
    doi: "10.1038/s41591-026-04502-7",
    folder: "2026_NatMed_Shen_면역항암제_반응예측AI",
    versions: ["NatMed2026_면역항암제반응예측AI_교과서.html"]
  },
  {
    added: "2026-11-14",
    year: 2026,
    journal: "NAR Genomics and Bioinformatics",
    author: "Aicher",   // 제1저자 Joseph K Aicher. 교신 Yoseph Barash (U Penn)
    title: "PSI의 분모는 이벤트 타입이 아니라 exon이 정한다",
    summary: "MAJIQ의 LSV는 한 exon에서 나가거나 들어오는 splicing 연결을 모아 그 집합을 PSI의 분모로 삼는다 — 분모를 사용자가 고르지 않는다. 그래서 rMATS에 타입이 없어 못 재는 이벤트도 타입 이름 없이 표현된다. V3의 개선은 속도다: GTEx 200샘플 190회 비교가 18× 빨라져 151분. 정확도는 V2와 거의 같고(RR 차이 약 2%) 메모리는 오히려 늘었다(4.9→11.4 GB). 짧은 intron을 과소검출하던 IR 휴리스틱 편향은 확률 모델로 고쳤다. junction 기반 국소 정량이라 full-length 비율은 대체하지 못한다.",
    tags: {
      method: ["방법론 논문", "alternative splicing", "splice junction", "도구 개발", "short-read"],
      sample: ["사람", "세포주"]
    },
    doi: "10.1093/nargab/lqag126",
    folder: "2026_NARGAB_Aicher_MAJIQ_splicing정량",
    versions: ["NARGAB2026_MAJIQ_V3_교과서.html"]
  },
  {
    added: "2026-11-18",
    year: 2023,
    journal: "Nature Cancer",
    author: "Zhou",   // 제1저자 Xu Zhou. 마지막 저자 Bailey
    title: "항암 후 남은 암세포는 약을 해독하는 표현형으로 버틴다",
    summary: "치료 전·후 PDAC 조직을 bulk RNA-seq(gene-level count)과 multiplex IF로 맞댄 연구. WGCNA로 gene program 15개를 뽑아 치료 후 조직이 다르다는 걸 보이고, 조직에서 GATA6 핵신호가 유의하게 높아진다(P=8.1×10⁻⁸). KRT17은 코호트 전체로는 안 늘지만(P=0.088) mFFX 치료 후 KRT17 높은 환자는 생존이 나쁘다(P=0.014). GATA6+KRT17+ hybrid 세포 자체는 생존과 무관하고(P=0.88), 핵심은 CYP3A다 — irinotecan을 활성 SN-38 대신 비활성 APC/NPC로 돌려 약을 버틴다. 오가노이드에 ketoconazole을 같이 주면 IC50이 8.07→0.87 µM(9.3배)로 떨어지고 SN-38로 바꾸면 그 효과가 사라져, 내성이 prodrug 전환 단계에 있다는 걸 보였다. isoform·splicing·long-read는 전혀 다루지 않는다.",
    tags: {
      gene: ["GATA6", "KRT17", "CYP3A", "basal-like"],
      method: ["항암 전후", "short-read", "multiplex IF"],
      sample: ["사람", "오가노이드"],
      site: ["원발"]
    },
    doi: "10.1038/s43018-023-00628-6",
    folder: "2023_NatCancer_Zhou_항암후_persister세포",
    versions: ["NatCancer2023_항암후_persister세포_교과서.html"]
  },
  {
    added: "2026-11-28",
    year: 2026,
    journal: "Nucleic Acids Research",
    author: "Chervontseva",   // 공동 제1저자 Chervontseva·Tsoy. 교신 Olga Tsoy (Völker·List도 교신)
    title: "splicing을 빠짐없이 찾으려면 150–200 M이 필요하다 — PSI를 정확히 재는 기준은 아니다",
    summary: "MAJIQ로 AS 검출 수를 깊이별로 셌다. 새 검출 <1 % 기준으로 저발현 150–200 M, 고발현 100–150 M이 나왔지만, 100번 하위샘플링에서 100번 다 잡히는 기준으로는 300 M에서도 계속 늘어난다. GTEx(41 M)는 AS 유전자를 최대 7489개, TCGA(109 M)는 최대 2935개 놓친다는 외삽. 근거는 깊은 샘플 7개(심장·지방·시상하부)뿐이고, PSI 정밀도는 재지 않았으며 PSI 5 % 미만 이벤트와 AF 이벤트 타입은 다루지 않았다.",
    tags: {
      method: ["방법론 논문", "alternative splicing", "splice junction", "short-read", "시퀀싱 깊이"],
      sample: ["사람"]
    },
    doi: "10.1093/nar/gkag653",
    folder: "2026_NAR_Chervontseva_splicing시퀀싱깊이",
    versions: ["NAR2026_splicing시퀀싱깊이_교과서.html"]
  },
  {
    added: "2026-11-30",
    year: 2026,
    journal: "Cancer Research",
    author: "Shi",            // 공동 제1저자 넷: Shi·Yan·Yu Zhang·Yaqi Zhang. 교신 Tianxing Zhou·Jihui Hao 외 3명
    title: "항암제가 암세포를 깨우는 게 아니라, 간세포를 늙게 만들어서 깨운다",
    summary: "DormTracer로 잠든 DTC를 추적해 사슬을 깔았다 — 항암(gemcitabine+nab-paclitaxel) → 간세포 노화 → TGFβ 분비 → SMAD 의존 NETosis → NET-DNA가 DTC의 CCDC25를 때려 PI3K–AKT를 켜고 지질을 쌓으며 재활성. NET·TGFβ·CCDC25를 각각 끊으면 재활성과 간전이가 줄었다. 단 기능 근거는 전부 마우스고 Figure 3에는 사람 조직 패널이 0개다 — 사람은 짝지은 혈청 TGFβ 20명과 보충자료뿐이다. 혈청 NET-DNA의 재발 예측 AUC 0.843·0.783·0.740·0.810(췌장·대장·폐·유방)이 본문 유일한 수치인데 n이 안 적혀 있고 생존 곡선은 보충자료에만 있다. 교과서 12.2절에 논문 내부 불일치 다섯 개를 따로 적어뒀다.",
    tags: {
      gene: ["세포노화", "NET", "TGFβ", "CCDC25", "지질 대사"],
      method: ["항암 전후", "마우스 모델", "치료 실험"],
      sample: ["마우스", "사람", "세포주"],
      site: ["간전이", "원발"]
    },
    doi: "10.1158/0008-5472.CAN-26-0151",
    folder: "2026_CancerRes_Shi_항암후_간DTC재활성",
    versions: ["CancerRes2026_항암후_간DTC재활성_교과서.html"]
  },
  {
    added: "2026-12-04",
    year: 2025,
    journal: "Nature Genetics",
    author: "Chalabi Hajkarim",   // 제1저자. 교신 Benjamin Izar, 공동 교신 Gulam A. Manji
    title: "원발 췌장암 세포가 자기가 갈 장기의 정상 세포 프로그램을 미리 켜고 있다",
    summary: "수술한 PDAC 744명에서 첫 재발이 간 단독(100명)인 환자가 폐 단독(31명)보다 생존이 나빴다 — 중앙 OS 1.96년 대 4.39년(P = 8×10⁻⁴). 신선동결 원발 28개 중 21개에서 snRNA-seq에 성공했는데 성공이 한쪽으로 쏠려 최종 분자 코호트는 간 8명 / 폐 13명뿐이다. 그 원발 악성세포의 전사 프로파일이 각각 정상 간·폐 실질세포를 닮았고, LIV-MR signature를 정상 간에 대면 hepatocyte·cholangiocyte에서 Cohen’s d = 3.6으로 뜬다. MET500 전이, 원발 간·폐 종양, CCLE-MetMap500 세포주에서 재현된다. 상위 1,000개 유전자 중 CNV 의존도가 두 군 사이에 다른 건 38개뿐이라 copy number로는 설명되지 않는다. 다만 perturbation이 하나도 없는 관찰 연구이고 gene 수준이라 transcript·isoform 해상도가 없다. ALB는 전문에 한 번도 나오지 않는다.",
    tags: {
      gene: ["EMT", "장기 프로그램"],
      method: ["single-cell", "짝지은 조직"],
      sample: ["사람", "세포주", "마우스"],
      site: ["원발", "간전이", "폐전이"]
    },
    doi: "10.1038/s41588-025-02345-5",
    folder: "2025_NatGenet_Hajkarim_전이장기선택",
    versions: ["Hajkarim2025_교과서.html"]
  },
  {
    added: "2026-12-05",
    year: 2026,
    journal: "NAR Genomics and Bioinformatics",
    author: "Zavileyskiy",   // 제1저자 Lev Zavileyskiy. 교신 Dmitri D. Pervouchine
    title: "NMD 표적 isoform의 PSI는 실제 splicing 비율을 깎아 보인다 — γ 하나로 되돌리지만, 'NMD 표적' 주석의 약 1/3은 NMD를 피한다",
    summary: "관측 Ψ와 분해 전 splicing률 r을 파라미터 γ(NMD transcript의 상대 분해 속도) 하나짜리 선형분수변환으로 묶었다. γ는 검증 세트 15.93, 전체 예측 세트 7.77이고, 실제로 NMD에 민감한 비율은 0.95에서 전체 0.66까지 떨어진다. 실험 간 sensitive/evading 분류 일치는 F1 0.69~0.87로 완벽하지 않고, PC3 세포 검증은 6개 중 4개만 유의하다. γ를 구하려면 NMD 억제나 핵·세포질 분획이 필요해 수술 조직에는 바로 못 쓴다. AF 이벤트, long-read, 암 조직은 다루지 않는다.",
    tags: {
      gene: ["NMD"],
      method: ["방법론 논문", "alternative splicing", "splice junction", "short-read"],
      sample: ["세포주", "사람"]
    },
    doi: "10.1093/nargab/lqag145",
    folder: "2026_NARGAB_Zavileyskiy_NMD보정_PSI",
    versions: ["NARGAB2026_NMD_PSI보정_교과서.html"]
  }
];
