defineSection({
  type: "results",
  blocks: [
    {
      heading: "Can the model answer both questions correctly?",
      text: "Each paired metric covers 440 pairs. Cross-time tests whether an earlier answer survives a scene change. Cross-state tests whether the model can give different answers about the past and present at the same instant. Consistency measures current-state accuracy among cases where both cross-time answers were correct.",
      benchmarks: [
        {
          label: "LLaVA-OneVision-7B",
          summary: "StreamLoG reaches 22.0% in FP16 and 22.3% in INT8 on cross-state pairs, compared with 15.2% for StreamKV. ReKV has the highest cross-time score at 40.2%.",
          table: {
            caption: "Table 2 · SCE accuracy (%) on LLaVA-OneVision-7B. Bold indicates the highest score in each column.",
            columns: ["Method", "Current at t₁", "Prior at t₂", "Current at t₂", "Cross-time", "Cross-state", "Consistency"],
            rows: [
              { cells: ["Text only (no video)", "28.9", "31.8", "29.1", "22.0", "7.0", "18.6"] },
              { cells: ["SimpleStream", "54.3", "23.9", "50.5", "16.8", "4.8", "21.6"] },
              { cells: ["HERMES", "57.7", "27.5", "45.9", "21.4", "7.0", "26.6"] },
              { cells: ["CausalMem", "53.4", "32.0", "41.6", "25.7", "10.0", "33.6"] },
              { cells: ["CoRDS", "57.3", "34.8", "44.5", "28.0", "11.1", "37.4"] },
              { cells: ["InfiniPot-V", "53.2", "38.6", "41.8", "30.7", "13.2", "35.6"] },
              { cells: ["ReKV", "57.3", "48.4", "33.2", "40.2", "14.8", "30.5"], best: ["Prior at t₂", "Cross-time"] },
              { cells: ["StreamKV", "55.5", "46.1", "33.2", "38.4", "15.2", "33.1"] },
              { cells: ["MuKV", "52.7", "36.8", "30.5", "28.2", "7.5", "20.2"] },
              { cells: ["StreamingTOM", "52.5", "43.6", "34.3", "34.1", "11.6", "27.3"] },
              { cells: ["ShallowStream", "58.9", "30.7", "51.4", "22.0", "7.5", "22.7"], best: ["Current at t₁", "Current at t₂"] },
              { cells: ["StreamLoG (FP16)", "56.6", "47.3", "47.5", "39.1", "22.0", "49.4"], highlight: true },
              { cells: ["StreamLoG (INT8)", "56.6", "47.5", "47.5", "39.1", "22.3", "50.0"], best: ["Cross-state", "Consistency"], highlight: true }
            ]
          }
        },
        {
          label: "Qwen2.5-VL-7B",
          summary: "On Qwen, StreamLoG reaches 17.7% in FP16 and 17.5% in INT8 on cross-state pairs. ReKV comes closest at 15.9%. StreamLoG also leads on cross-time pairs at 43.9%.",
          table: {
            caption: "Table 2 · SCE accuracy (%) on Qwen2.5-VL-7B. Bold indicates the highest score in each column.",
            columns: ["Method", "Current at t₁", "Prior at t₂", "Current at t₂", "Cross-time", "Cross-state", "Consistency"],
            rows: [
              { cells: ["SimpleStream", "60.0", "30.7", "46.8", "24.1", "3.6", "11.3"], best: ["Current at t₂"] },
              { cells: ["HERMES", "60.5", "50.0", "38.0", "42.3", "15.0", "30.6"], best: ["Current at t₁"] },
              { cells: ["ReKV", "60.2", "48.2", "37.0", "42.3", "15.9", "32.3"] },
              { cells: ["StreamLoG (FP16)", "59.8", "51.4", "40.7", "43.9", "17.7", "35.8"], best: ["Prior at t₂", "Cross-time", "Cross-state"], highlight: true },
              { cells: ["StreamLoG (INT8)", "59.8", "50.9", "40.7", "43.6", "17.5", "35.9"], best: ["Consistency"], highlight: true }
            ]
          }
        }
      ]
    },
    {
      heading: "What happens as the gap between questions grows?",
      text: "When the two questions are more than nine minutes apart, StreamLoG answers both correctly on 47.1% of cross-time pairs and 24.3% of cross-state pairs.",
      image: "assets/query-gap.webp", imageDark: "assets/query-gap-dark.webp",
      imageNarrow: "assets/query-gap-mobile.webp", imageNarrowDark: "assets/query-gap-mobile-dark.webp",
      alt: "Paired accuracy across query gaps of up to 3, 3–6, 6–9, and over 9 minutes. StreamLoG cross-time scores are 37.3, 37.5, 38.9, and 47.1 percent. Cross-state scores are 20.0, 21.9, 27.8, and 24.3 percent.",
      caption: "Figure 4. Each time bin contains a different set of SCE pairs. Recent-frame denotes SimpleStream. Bounded-memory and retrieval-based curves show averages within each family."
    },
    {
      heading: "How does StreamLoG perform on existing benchmarks?",
      benchmarks: [
        {
          label: "LLaVA-OneVision-7B",
          summary: "SimpleStream reaches 55.8% on RTV-Bench using the five most recent frames, yet scores 4.8% on SCE cross-state pairs. The two evaluations probe different aspects of streaming memory.",
          table: {
            caption: "Table 3 · Accuracy (%) on LLaVA-OneVision-7B. OVO-Bench averages its real-time and backward scores, StreamingBench uses the ten real-time tasks, and RTV-Bench reports overall accuracy.",
            columns: ["Method", "OVO-Bench", "StreamingBench", "RTV-Bench"],
            rows: [
              { cells: ["SimpleStream", "58.8", "72.1", "55.8"] },
              { cells: ["HERMES", "60.1", "74.2", "52.9"], best: ["OVO-Bench", "StreamingBench"] },
              { cells: ["CausalMem", "55.3", "71.3", "50.8"] },
              { cells: ["CoRDS", "58.8", "73.4", "47.7"] },
              { cells: ["InfiniPot-V", "56.6", "71.8", "51.4"] },
              { cells: ["ReKV", "54.6", "69.2", "47.9"] },
              { cells: ["StreamKV", "53.8", "70.4", "48.4"] },
              { cells: ["MuKV", "47.0", "60.5", "42.8"] },
              { cells: ["StreamingTOM", "51.2", "68.3", "46.7"] },
              { cells: ["ShallowStream", "58.7", "70.6", "56.8"], best: ["RTV-Bench"] },
              { cells: ["StreamLoG (FP16)", "60.1", "73.2", "53.5"], best: ["OVO-Bench"], highlight: true },
              { cells: ["StreamLoG (INT8)", "60.1", "73.2", "53.5"], best: ["OVO-Bench"], highlight: true }
            ]
          }
        },
        {
          label: "Qwen2.5-VL-7B",
          summary: "StreamLoG reaches 58.7% on OVO-Bench in FP16 and 58.8% in INT8. HERMES leads on StreamingBench and SimpleStream leads on RTV-Bench.",
          table: {
            caption: "Table 3 · Accuracy (%) on Qwen2.5-VL-7B. OVO-Bench averages its real-time and backward scores, StreamingBench uses the ten real-time tasks, and RTV-Bench reports overall accuracy.",
            columns: ["Method", "OVO-Bench", "StreamingBench", "RTV-Bench"],
            rows: [
              { cells: ["SimpleStream", "58.1", "71.3", "56.0"], best: ["RTV-Bench"] },
              { cells: ["HERMES", "55.5", "74.2", "53.8"], best: ["StreamingBench"] },
              { cells: ["ReKV", "55.1", "73.0", "51.2"] },
              { cells: ["StreamLoG (FP16)", "58.7", "73.4", "54.4"], highlight: true },
              { cells: ["StreamLoG (INT8)", "58.8", "73.4", "54.4"], best: ["OVO-Bench"], highlight: true }
            ]
          }
        }
      ]
    },
    {
      heading: "What does each memory component contribute?",
      text: "Grouping recovers prior-state accuracy after factorization. Sharing reduces storage from 11.8% to 5.8% of raw KV. At the same storage cost, enabling the gate raises current-state accuracy from 42.0% to 47.5%.",
      table: {
        caption: "Table 4 · Component ablation on SCE. Factorize uses one group per frame, Group enables BKM grouping, and Share enables cross-frame sharing with residual correction. Storage is a percentage of raw KV. All scores are percentages.",
        columns: ["Factorize", "Group", "Share", "Gate", "Storage ↓", "Prior at t₂", "Current at t₂", "Cross-time", "Cross-state"],
        rows: [
          { cells: ["", "", "", "", "100.0", "47.7", "36.4", "40.2", "16.1"] },
          { cells: ["✓", "", "", "", "1.3", "35.9", "46.8", "28.6", "12.7"] },
          { cells: ["✓", "✓", "", "", "11.8", "47.3", "40.7", "39.3", "17.5"] },
          { cells: ["✓", "✓", "✓", "", "5.8", "48.0", "42.0", "39.8", "18.4"] },
          { cells: ["✓", "✓", "✓", "✓", "5.8", "47.3", "47.5", "39.1", "22.0"], highlight: true }
        ]
      }
    },
    {
      id: "look-back-rate",
      heading: "When does the gate look back?",
      text: "Across SCE, the gate retrieves past frames for 89.8% of prior-state questions and 52.0% of current-state questions. The largest gap is on SCE clips drawn from OVO-Bench, at 44.6 percentage points.",
      image: "assets/look-back-rate.webp", imageDark: "assets/look-back-rate-dark.webp",
      imageNarrow: "assets/look-back-rate-mobile.webp", imageNarrowDark: "assets/look-back-rate-mobile-dark.webp",
      alt: "Gate look-back rates, current versus prior: SCE overall 52.0% and 89.8%, RTV-Bench clips 56.2% and 93.1%, StreamingBench clips 47.3% and 84.8%, OVO-Bench clips 33.8% and 78.4%. On the full OVO-Bench the rates are 55.4% and 68.8%.",
      caption: "Figure C. Each point shows how often the gate retrieves past frames at τ = 0.015. The top four rows cover SCE. The bottom row compares 837 real-time and 631 backward-tracing questions from OVO-Bench."
    },
    {
      heading: "What does it cost to keep the past?",
      text: "Across 1,323 streams, StreamLoG uses about one sixteenth of raw FP16 KV storage per past frame. On a 1,024-frame stream, writing a frame takes 160 ms. The median time to the first answer token is about 196 ms with FP16 look-back and 45 ms on the recent-only route.",
      narrowOverview: {
        image: "assets/memory-growth-mobile.webp", imageDark: "assets/memory-growth-mobile-dark.webp",
        alt: "KV storage growth over 10,360 frames and StreamLoG FP16 storage per past frame across 1,323 streams."
      },
      viewLabel: "Latency metric",
      figureViews: [
        { label: "Write", image: "assets/memory-write.webp", imageDark: "assets/memory-write-dark.webp",
          imageNarrow: "assets/memory-write-mobile.webp?v=2", imageNarrowDark: "assets/memory-write-mobile-dark.webp?v=2",
          narrowAlt: "Mean write time per frame in milliseconds. StreamLoG FP16 takes 160 ms and INT8 takes 168 ms.",
          alt: "Memory growth and per-frame write times. StreamLoG writes a frame in 160 ms in FP16 and 168 ms in INT8." },
        { label: "TTFT", image: "assets/memory-latency.webp", imageDark: "assets/memory-latency-dark.webp",
          imageNarrow: "assets/memory-latency-mobile.webp?v=2", imageNarrowDark: "assets/memory-latency-mobile-dark.webp?v=2",
          narrowAlt: "Median time to first token in milliseconds. StreamLoG takes 196 ms in FP16, 213 ms in INT8, or 45 ms using recent frames alone.",
          alt: "Memory growth and median time to first token. StreamLoG takes 196 ms with FP16 look-back, 213 ms with INT8 look-back, and 45 ms with recent frames alone." }
      ],
      caption: "Figure 5. Storage includes the retrieval index and excludes the recent window. The box marks the middle 50% of streams, the line the median, and the whiskers the 10th and 90th percentiles. Latency was measured at 1 fps on LLaVA-OneVision-7B with one RTX A6000."
    }
  ]
});
