export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  preview: string;
  content: string;
  image?: string;
}

export const posts: BlogPost[] = [
  {
    slug: "coconut-disease-prediction",
    title: "🌴 Coconut Tree Disease Prediction using EfficientNetB0",
    date: "November 11, 2025",
    preview:
      "After testing 10 different model versions, I finally achieved 99% accuracy using EfficientNetB0 — my best model yet!",
    content: `
I built a deep learning model to identify coconut tree diseases using image classification.  

Coconut farming plays a vital role in the livelihood of millions of Indian farmers. Yet the practice of coconut farming is not as fruitful due to disease and pest attacks, which often go undetected until it’s too late. To solve this problem, proposed to us by the agri university, my teammates and I developed an AI-integrated system that predicts diseases at early stages.  

After testing over 10 different versions, including Sequential and transfer learning models,  
I finalized an EfficientNetB0 fine-tuned architecture that achieved an outstanding 99% validation accuracy.  

🔍 Key Highlights:
- Used Functional API for flexibility  
- Added transfer learning with EfficientNetB0  
- Included class weights and label smoothing to improve robustness  
- Achieved near-perfect prediction performance  

This project taught me how to design, fine-tune, and evaluate models efficiently.  
It's the project I’m most proud of so far 🚀  
    `,
    image: "/image.jpg",
  },
  {
    slug: "mental-health-assistance",
    title: "🧠 Mental Health Assistance using AI",
    date: "November 10, 2025",
    preview:
      "An AI-based system that uses DeepFace, Mindbox, and OpenCV to detect live emotions from webcam feed and provide mental health support.",
    content: `
This project was inspired by the 2025 Smart India Hackathon (SIH) statements.  
It is a small module of a larger system that aims to help higher education students receive stigma-free mental health guidance while maintaining anonymity.  

It leverages:
- DeepFace for emotion detection  
- Mindbox for personalized support responses  
- OpenCV for real-time webcam emotion tracking  

The system predicts live emotions from webcam feed and provides empathetic feedback or resources accordingly.  
It’s my way of exploring how AI can contribute to mental well-being and empathy 💭  

🔧 Technologies:
- Python (DeepFace, OpenCV)
- Emotion classification
- Real-time processing with camera feed  
    `,
    image: "/Mental.webp",
  },
  {
    slug: "about-me",
    title: "💬 About Me — The Journey So Far",
    date: "November 9, 2025",
    preview:
      "I’m Harsha — a passionate CSE student who loves exploring AI, deep learning, and building cool, impactful projects 🚀",
    content: `
Hey there! 👋 I'm Harsha, a Computer Science student at Sri Ramakrishna Engineering College who is passionate about AI, Deep Learning, and building meaningful projects.  

I love experimenting with models, creating small but powerful applications, and sharing my learnings.  
My journey so far includes projects on:
- 🌴 Coconut Disease Detection
- 🧠 Emotion Recognition & Mental Health AI


Outside tech, I enjoy dance, music, and creative writing ✨  
    `,
    image: "/me.webp",
  },
];
