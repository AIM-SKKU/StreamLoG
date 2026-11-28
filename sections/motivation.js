defineSection({
  type: "motivation",
  blocks: [
    {
      heading: "What should a model remember after a scene changes?",
      text: "A model can recognize each scene as it happens and still forget an earlier one. State-Contrastive Evaluation (SCE) tests whether both answers survive a change of state.",
      loopMedia: {
        src: "", poster: "", alt: "StreamLoG motivation video",
        placeholder: "Motivation video coming soon"
      }
    },
    {
      layout: "split",
      heading: "How does SCE test video memory?",
      text: "State-Contrastive Evaluation (SCE) follows a scene as its state changes. In Figure 1, the road is in daylight (s₁) at time t₁ and in darkness (s₂) at time t₂. The notation s₁@t₂ means asking about the earlier daylight scene after nightfall.",
      notes: [
        { heading: "Cross-time · s₁@t₁ and s₁@t₂", text: "Ask about the same state at two times. The correct answers are day and day." },
        { heading: "Cross-state · s₁@t₂ and s₂@t₂", text: "At the later time, ask about the earlier scene and the current scene. The correct answers are day and night." }
      ],
      image: "assets/figure-1.webp",
      alt: "Figure 1 shows a drive from day to night. The model recognizes each current state but answers night when asked about the earlier daylight scene. The red cross-time and blue cross-state pairs share this error.",
      caption: "Figure 1. Each pair earns credit only when both answers are correct. The model says “night” for s₁@t₂, so both pairs fail."
    }
  ]
});
