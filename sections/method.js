defineSection({
  type: "method",
  blocks: [
    {
      heading: "What to store, and when to read it",
      text: "A frozen video model processes each frame once. StreamLoG keeps recent keys and values at full precision and stores a compact, individually retrievable record as each frame leaves the window.",
      image: "assets/figure-3.webp",
      alt: "StreamLoG architecture. The write path factors and summarizes tokens from each departing frame. The read path uses a question-dependent gate to choose recent frames or retrieval.",
      caption: "Figure 3. Follow a frame into the archive, then follow a question back to its evidence."
    },
    { notes: [
      { heading: "Writing a frame", text: "Tokens with similar keys and values are grouped. Each group stores low-rank summaries of deviations from its center. Similar groups in different frames share statistics, while each frame keeps its own retrieval key." },
      { heading: "Reading for a question", text: "The gate compares the question’s representation with and without recent frames. A small change triggers a search of the archive. On LLaVA-OneVision the gate examines five recent frames and can retrieve up to 54 earlier ones." }
    ] }
  ]
});
