defineSection({
  type: "motivation",
  blocks: [
    {
      heading: "How can a video model remember both past and present?",
      text: "After dark, a question about the drive can still refer to daylight. Follow a frame into StreamLoG’s compact archive, then see how the model decides whether to look back when a question arrives.",
      loopMedia: {
        // Footage: RTV-Bench, DrivingCam_078. Charts redraw the paper's Figures 2, 4 and 5a.
        src: "assets/streamlog-overview.mp4",
        poster: "assets/streamlog-overview-poster.jpg",
        alt: "StreamLoG paper overview, 105 seconds, silent. A drive from day to night introduces SCE and its paired cross-time and cross-state metrics. A scatter plot shows existing methods favoring either the current or the earlier state, with StreamLoG beyond their frontier at 47.5% and 47.3%. Animations then show how a departing frame becomes a compact record and how a gate decides whether to look back. Final charts show paired accuracy across query gaps and key/value storage growth over a 10,360-frame stream."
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
