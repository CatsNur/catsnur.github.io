export interface Repo {
  name: string;
  url: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string; // short summary, also used as the page description
  image: string;
  // titles must match entries in publications.ts exactly (ignoring case and punctuation)
  publicationTitles: string[];
  repos: Repo[];
  // talks, panels and similar; shown as a list under the publications
  appearances?: { text: string; url: string }[];
}

// Each project here gets a page at /projects/<slug>.
export const projects: Project[] = [
  {
    slug: "visual-comfort-ar",
    title: "Visual Comfort when interacting in AR",
    description:
      "Augmented-reality systems often present virtual content at fixed focal distances, which can cause visual fatigue and discomfort. This project studies how focal distance affects blur perception and task performance when users switch between virtual instructions and real objects, and how blur and cognitive load interact, evaluated on commercial AR devices under naturalistic conditions.",
    image: "/rayneo.png",
    publicationTitles: ["Visual Comfort During Context Switching in Naturalistic Tasks for AR Interaction"],
    repos: [],
    appearances: [
      {
        text: "Panelist, \"AR/VR/MR Panel: Human Vision Science Tools for the Development of XR Systems\", SPIE Photonics West, January 2026",
        url: "https://spie.org/photonics-west/event/ar-vr-mr-panel-human-vision-science-tools-for-the-development-of-xr-systems/7101202",
      },
    ],
  },
  {
    slug: "gaze-error-recognition",
    title: "Realtime error recognition in gaze-based selection",
    description:
      "Misinterpretation of gaze remains a source of error in gaze-based interaction. This project develops anomaly detection that models expected gaze patterns to find and correct unintended selections in real time, and studies how users' preferences and precision shape gaze-based interaction in virtual reality.",
    image: "/errordetect.png",
    publicationTitles: [
      "A Real-Time Error Prevention System for Gaze-Based Interaction in Virtual Reality Based on Anomaly Detection",
      "Recognition of errors in gaze-based interaction with anomaly detection",
      "The interplay of user preference and precision in different gaze-based interaction methods in virtual environments",
      "Communication breakdown: Gaze-based prediction of system error for AI-assisted robotic arm simulated in VR",
      "Leveraging gaze for potential error prediction in AI-support systems: An exploratory analysis of interaction with a simulated robot",
      "Bi-Directional Gaze-Based Communication: A Review",
    ],
    repos: [
      {
        name: "Maia_gaze4holo",
        url: "https://github.com/CatsNur/Maia_gaze4holo",
        description: "Gaze-based interaction and error detection for HoloLens 2, developed in the MAIA research project.",
      },
    ],
  },
  {
    slug: "expert-ai-collaboration",
    title: "Gaze and cognitive indicators of how experts interact with AI diagnostic support systems",
    description:
      "The effectiveness of AI diagnostic support depends as much on human psychology as on model performance. This project uses eye tracking and behavior analysis to understand why and how clinicians interact with AI systems, across medical specialties and levels of expertise, aiming for human-centered usability metrics and design guidelines.",
    image: "/DentalET.png",
    publicationTitles: [
      "Expert gaze as a usability indicator of medical AI decision support systems: a preliminary study",
      "Impact of artificial intelligence on dentists' gaze during caries detection: A randomized controlled trial",
      "User trust on an explainable AI-based medical diagnosis support system",
      "Pupil diameter differentiates expertise in dental radiography visual search",
      "Gaze patterns of dentists while evaluating bitewing radiographs",
    ],
    repos: [],
  },
  {
    slug: "gaze-informed-action-recognition",
    title: "Gaze-informed object sequences for egocentric action recognition",
    description:
      "Manually labeling areas of interest in dynamic scenes is time-consuming. Together with my Master's student Zhengyu Su, we developed a fully automatic pipeline in which gaze fixations guide the open-vocabulary detector YOLO-World to identify attended objects. These are encoded as temporally ordered token scanpaths and classified with a lightweight BiGRU, evaluated on the public EGTEA Gaze+ egocentric dataset. The pipeline relies on pretrained models and the code is openly available.",
    image: "/gaze_action_recognition.jpg",
    publicationTitles: [
      "Gaze-informed Object Sequences for Egocentric Action Recognition using Deep Learning",
      "MAM: Transfer learning for fully automatic video annotation and specialized detector creation",
    ],
    repos: [
      {
        name: "gaze-informed-action-recognition",
        url: "https://github.com/CatsNur/gaze-informed-action-recognition",
        description: "Implementation of a gaze-aware pipeline for egocentric action recognition.",
      },
    ],
  },
];
