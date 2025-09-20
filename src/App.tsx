import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BlogPage from './pages/BlogPage';
import IntakeFormPage from './pages/IntakeFormPage';
import ScreeningPage from './pages/ScreeningPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import AccessibilityPage from './pages/AccessibilityPage';
import PricingPage from './pages/PricingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ADHDScreeningPage from './pages/services/ADHDScreeningPage';
import DepressionScreeningPage from './pages/services/DepressionScreeningPage';
import AnxietyScreeningPage from './pages/services/AnxietyScreeningPage';
import AddictionTreatmentPage from './pages/services/AddictionTreatmentPage';
import MedicationTaperingPage from './pages/services/MedicationTaperingPage';
import BlogPostPage from './components/BlogPostPage';

// Blog post data
const blogPosts = [
  {
    id: 1,
    title: "Starting ADHD Therapy: Evidence-Based Approaches at Myalo Behavioral Health",
    content: `
      <h2>Understanding ADHD: A Comprehensive Approach</h2>
      <p>Attention-Deficit/Hyperactivity Disorder (ADHD) is one of the most commonly diagnosed neurodevelopmental conditions, affecting both children and adults. At Myalo Behavioral Health, our approach to initiating therapy for ADHD is rooted in the gold standard of psychological care — a combination of comprehensive assessment, accurate diagnosis using the DSM-5 criteria, and implementation of evidence-based interventions tailored to each individual.</p>
      
      <h3>Accurate Diagnosis: Grounded in the DSM-5</h3>
      <p>The Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition (DSM-5) defines ADHD by a persistent pattern of inattention and/or hyperactivity-impulsivity that interferes with functioning or development. Symptoms must be present in multiple settings (e.g., home, school, work), appear before the age of 12, and significantly impair social, academic, or occupational functioning.</p>
      
      <p>At Myalo, the diagnostic process involves:</p>
      <ul>
        <li><strong>Structured Clinical Interviews:</strong> We use standardized tools and interviews with the individual, caregivers, or teachers to gather reliable symptom history.</li>
        <li><strong>Rating Scales and Checklists:</strong> Tools such as the Vanderbilt Assessment Scales or the Conners Comprehensive Behavior Rating Scales help evaluate symptom severity and co-occurring conditions.</li>
        <li><strong>Rule-Out Assessments:</strong> Conditions like anxiety, depression, learning disorders, or sleep problems can mimic ADHD symptoms. A full evaluation ensures diagnostic accuracy.</li>
      </ul>
      
      <p>This careful, evidence-based approach ensures that each client receives a diagnosis that reflects their lived experience and meets professional standards.</p>
      
      <h3>Initiating Evidence-Based Treatment</h3>
      <p>Once a diagnosis is confirmed, Myalo Behavioral Health follows a multi-modal treatment plan in line with guidelines from organizations such as the American Academy of Pediatrics (AAP), the American Psychological Association (APA), and recent peer-reviewed literature.</p>
      
      <h4>1. Psychoeducation and Support</h4>
      <p>Education about ADHD is the first step. Clients and families learn about the neurological underpinnings of ADHD, its manifestations, and realistic expectations from treatment. Building this foundation fosters collaboration, reduces stigma, and empowers individuals to participate actively in their care.</p>
      
      <h4>2. Behavioral Therapy</h4>
      <p>Especially effective for children and adolescents, behavioral therapy focuses on reinforcing positive behaviors, improving executive function skills (e.g., time management, organization), and reducing disruptive behaviors. Parents are often included in therapy sessions for skill-building and support.</p>
      
      <h4>3. Cognitive Behavioral Therapy (CBT)</h4>
      <p>For older adolescents and adults, CBT for ADHD targets negative thinking patterns, low self-esteem, and emotional regulation. It equips clients with practical coping strategies to improve focus and manage impulsivity in daily life.</p>
      
      <h4>4. Medication Management</h4>
      <p>For many individuals, stimulant medications (like methylphenidate or amphetamines) or non-stimulants (such as atomoxetine) can significantly improve attention, focus, and behavior. Our providers work closely with each client to monitor effectiveness and adjust dosing as needed, prioritizing safety and shared decision-making.</p>
      
      <h3>Moving Forward with Confidence</h3>
      <p>At Myalo Behavioral Health, we believe that ADHD treatment is not one-size-fits-all. Initiating therapy means more than just diagnosing and prescribing — it involves building a relationship of trust, using evidence-based methods, and supporting individuals across the lifespan.</p>
      
      <p>If you or your child is experiencing symptoms of ADHD, our experienced team is here to guide you through a personalized, compassionate, and science-backed journey toward better mental health.</p>
    `,
    excerpt: "Adult ADHD affects millions of Canadians, yet many remain undiagnosed. Learn to recognize the subtle signs that distinguish adult ADHD from everyday stress, and discover evidence-based treatment approaches that can transform your daily life and productivity.",
    author: "Dr. Sarah Thompson",
    date: "March 18, 2024",
    readTime: "10 min read",
    image: "https://images.pexels.com/photos/3771074/pexels-photo-3771074.jpeg",
    category: "ADHD"
  },
  {
    id: 2,
    title: "Understanding ADHD in Adults: Signs, Symptoms, and Solutions",
    content: `
      <p>Attention-Deficit/Hyperactivity Disorder (ADHD) is often associated with childhood, but it's increasingly recognized that many adults live with undiagnosed or mismanaged ADHD. At Myalo Behavioral Health, we aim to help individuals understand the nuances of ADHD in adulthood, recognize the signs, and explore evidence-based solutions that lead to meaningful change.</p>
      
      <h2>What Is Adult ADHD?</h2>
      <p>ADHD is a neurodevelopmental condition characterized by patterns of inattention, impulsivity, and hyperactivity that interfere with daily functioning. While many people associate ADHD with fidgety children or classroom distractions, adults with ADHD often experience very different challenges.</p>
      
      <p>According to the DSM-5 (Diagnostic and Statistical Manual of Mental Disorders, 5th Edition), adult ADHD symptoms must be present before age 12, even if not diagnosed at the time. In adults, ADHD can appear as chronic disorganization, difficulty completing tasks, impulsive decision-making, or challenges with time management.</p>
      
      <h2>Common Signs and Symptoms in Adults</h2>
      <p>Adult ADHD symptoms can vary widely and are often masked by coping strategies or mistaken for other mental health concerns like anxiety or depression. Common signs include:</p>
      
      <ul>
        <li>Forgetfulness and poor short-term memory</li>
        <li>Difficulty sustaining attention in meetings or conversations</li>
        <li>Impulsive behaviors or speech</li>
        <li>Chronic procrastination or poor time management</li>
        <li>Trouble prioritizing tasks or following through on plans</li>
        <li>Restlessness or feeling constantly "on edge"</li>
        <li>Emotional dysregulation or low frustration tolerance</li>
      </ul>
      
      <p>It's important to note that ADHD often coexists with other conditions such as anxiety, depression, and substance use disorders, which can complicate diagnosis and treatment.</p>
      
      <h2>The Impact on Daily Life</h2>
      <p>Without appropriate treatment, ADHD can impact virtually every aspect of life—relationships, work performance, finances, and self-esteem. Adults with undiagnosed ADHD may describe feeling "lazy" or "broken," when in fact they are living with a neurological difference that requires understanding and support.</p>
      
      <p>At Myalo Behavioral Health, we recognize the profound relief many clients feel upon receiving a correct diagnosis. It often explains years of difficulty and opens the door to new strategies for success.</p>
      
      <h2>Evidence-Based Treatment Options</h2>
      <p>The most effective treatment for adult ADHD combines multiple approaches:</p>
      
      <h3>Cognitive Behavioral Therapy (CBT)</h3>
      <p>Tailored to ADHD, CBT helps individuals manage time, break tasks into manageable parts, and challenge negative thinking.</p>
      
      <h3>Medication</h3>
      <p>Stimulant medications (like methylphenidate or amphetamines) and non-stimulants may help improve focus and reduce impulsivity, as guided by a psychiatric provider.</p>
      
      <h3>Coaching and Skill-Building</h3>
      <p>ADHD coaches help clients structure routines, develop organizational systems, and build on strengths.</p>
      
      <h3>Lifestyle Interventions</h3>
      <p>Adequate sleep, physical activity, and nutrition can help regulate attention and mood.</p>
      
      <h2>Seeking Support</h2>
      <p>If you or someone you love is struggling with the symptoms of adult ADHD, know that support is available. At Myalo Behavioral Health, our multidisciplinary team uses a compassionate, evidence-based approach to help adults understand their brains and build strategies that work.</p>
      
      <p>ADHD isn't a personal failure—it's a treatable condition. With the right tools, support, and self-awareness, individuals with ADHD can thrive.</p>
    `,
    excerpt: "Adult ADHD affects millions of Canadians, yet many remain undiagnosed. Learn to recognize the subtle signs that distinguish adult ADHD from everyday stress, and discover evidence-based treatment approaches that can transform your daily life and productivity.",
    author: "Dr. Sarah Thompson",
    date: "March 15, 2024",
    readTime: "8 min read",
    image: "https://images.pexels.com/photos/3771074/pexels-photo-3771074.jpeg",
    category: "ADHD"
  },
  {
    id: 3,
    title: "The Role of AI in Modern Mental Health Care",
    content: `
      <p>In the digital age, Artificial Intelligence (AI) is transforming nearly every aspect of our lives, and mental health care is no exception. At Myalo Behavioral Health, we recognize the growing influence of AI-driven technologies and how they are reshaping access, diagnosis, and treatment in behavioral health services. While AI cannot replace the empathy and nuance of a human therapist, it can support and enhance care in powerful and promising ways.</p>
      
      <h2>Enhancing Early Detection and Screening</h2>
      <p>AI tools are being used to help identify early signs of mental health conditions such as depression, anxiety, and attention-deficit/hyperactivity disorder (ADHD). By analyzing speech patterns, facial expressions, or even text from online interactions, AI-powered algorithms can detect subtle cues that may indicate emotional distress—sometimes even before individuals recognize it themselves.</p>
      
      <p>At Myalo, we use validated digital assessment tools, many of which are supported by AI, to streamline intake evaluations and personalize the client's care journey from the first contact. This allows for more timely interventions and reduces the burden of lengthy diagnostic processes.</p>
      
      <h2>Personalizing Treatment Plans</h2>
      <p>No two individuals experience mental health conditions the same way. AI systems can sift through vast datasets from thousands of clinical cases to recommend highly tailored treatment approaches. For instance, machine learning models can predict which therapeutic modalities—such as Cognitive Behavioral Therapy (CBT) or mindfulness-based interventions—may be most effective based on the client's symptoms, personality traits, and history.</p>
      
      <p>We use these insights at Myalo to guide evidence-based care plans that fit each client's unique needs, rather than relying solely on generalized treatment pathways.</p>
      
      <h2>Improving Access to Care</h2>
      <p>AI is also making mental health care more accessible. Chatbots and virtual mental health assistants can offer 24/7 support, helping clients cope with stress, track mood, or practice coping strategies in between sessions. These tools don't replace therapy but serve as valuable extensions of care, particularly for those in rural or underserved areas.</p>
      
      <p>Additionally, automated appointment reminders, symptom trackers, and digital self-help tools reduce logistical barriers and help clients stay engaged in their treatment.</p>
      
      <h2>Enhancing Clinician Support</h2>
      <p>Behind the scenes, AI streamlines administrative tasks such as documentation, billing, and appointment scheduling, freeing up clinicians to spend more time focusing on therapeutic work. Natural language processing (NLP) tools can assist with clinical note-taking, allowing therapists to document sessions efficiently while maintaining compliance and accuracy.</p>
      
      <p>This operational support reduces burnout and improves overall care quality—something we prioritize at Myalo Behavioral Health.</p>
      
      <h2>Ethical Considerations and the Human Touch</h2>
      <p>While AI brings many benefits, it also raises important ethical questions. Privacy, data security, and algorithmic bias must be carefully addressed when integrating AI into clinical settings. At Myalo, we ensure that all AI tools are used responsibly, transparently, and always under the supervision of licensed professionals.</p>
      
      <p>Mental health is deeply personal. AI can enhance care, but it cannot replicate the empathy, trust, and intuition of a human therapist. Our approach combines the best of both: cutting-edge technology and compassionate, evidence-based treatment.</p>
      
      <h2>A Future of Smarter, More Compassionate Care</h2>
      <p>AI is not the future of mental health care—it's the present. At Myalo Behavioral Health, we're embracing AI to improve access, accuracy, and outcomes while never losing sight of what matters most: human connection. Together, we're building a mental health system that is more intelligent, inclusive, and impactful than ever before.</p>
    `,
    excerpt: "Discover how artificial intelligence is revolutionizing mental health care, from early detection to personalized treatment plans, while maintaining the essential human connection in therapy.",
    author: "Dr. Michael Chen",
    date: "March 12, 2024",
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg",
    category: "Technology"
  },
  {
    id: 4,
    title: "Beginning Therapy for Generalized Anxiety Disorder (GAD): An Evidence-Based Approach at Myalo Behavioral Health",
    content: `
      <p>Generalized Anxiety Disorder (GAD) is a common yet often misunderstood mental health condition that affects millions of people worldwide. At Myalo Behavioral Health, we use a structured, evidence-based approach to identify, diagnose, and treat GAD, providing our clients with the tools they need to manage anxiety and regain control of their lives.</p>
      
      <h2>Understanding GAD: DSM-5 Diagnostic Criteria</h2>
      <p>According to the Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition (DSM-5), GAD is characterized by excessive anxiety and worry occurring more days than not for at least six months, about a number of events or activities such as work, school, or social interactions. The individual finds it difficult to control the worry, and the anxiety is associated with at least three of the following symptoms:</p>
      
      <ul>
        <li>Restlessness or feeling keyed up</li>
        <li>Being easily fatigued</li>
        <li>Difficulty concentrating</li>
        <li>Irritability</li>
        <li>Muscle tension</li>
        <li>Sleep disturbances</li>
      </ul>
      
      <p>This anxiety causes significant distress or impairment in social, occupational, or other important areas of functioning and is not attributable to another mental health disorder, substance use, or medical condition.</p>
      
      <h2>Comprehensive Evaluation at Myalo</h2>
      <p>The first step at Myalo Behavioral Health is a comprehensive psychological evaluation conducted by licensed clinicians. We use standardized clinical interviews and validated anxiety assessment tools such as the GAD-7 (Generalized Anxiety Disorder 7-item scale) to understand the frequency, intensity, and impact of symptoms.</p>
      
      <p>We also assess for co-occurring disorders such as depression, panic disorder, or substance use, which often accompany GAD. A thorough evaluation helps ensure a precise diagnosis and informs the development of a personalized treatment plan.</p>
      
      <h2>Evidence-Based Treatment Planning</h2>
      <p>Once GAD is diagnosed, our team follows a structured, evidence-based care model drawn from clinical guidelines and the latest scholarly research.</p>
      
      <h3>Cognitive Behavioral Therapy (CBT)</h3>
      <p>CBT is the gold-standard treatment for GAD. This structured, time-limited therapy focuses on identifying and challenging irrational fears and cognitive distortions. Clients learn how to reframe anxious thoughts, practice exposure to feared situations, and develop healthier coping strategies. Numerous studies show that CBT significantly reduces worry and improves functioning.</p>
      
      <h3>Mindfulness-Based Approaches</h3>
      <p>Mindfulness-Based Stress Reduction (MBSR) and Acceptance and Commitment Therapy (ACT) are often integrated into GAD therapy at Myalo. These methods help clients tolerate uncertainty, stay present, and reduce the tendency to overthink or catastrophize.</p>
      
      <h3>Medication Management</h3>
      <p>In moderate to severe cases, SSRIs (Selective Serotonin Reuptake Inhibitors) such as sertraline or escitalopram may be prescribed to reduce chronic anxiety symptoms. Our psychiatrists and nurse practitioners provide medication management alongside therapy, ensuring a collaborative and well-monitored approach.</p>
      
      <h3>Psychoeducation and Lifestyle Support</h3>
      <p>Clients and their families receive education on how anxiety works in the brain and body, and how lifestyle changes such as regular sleep, exercise, and nutrition can support emotional regulation.</p>
      
      <h2>A Path Toward Peace</h2>
      <p>At Myalo Behavioral Health, beginning therapy for GAD means taking a compassionate, evidence-informed step toward a calmer, more grounded life. With the right support, people living with anxiety can not only manage their symptoms but also thrive. If you or someone you love is struggling with anxiety, we are here to help.</p>
    `,
    excerpt: "Learn about evidence-based approaches to treating Generalized Anxiety Disorder, from comprehensive evaluation to personalized treatment plans that help you regain control of your life.",
    author: "Dr. Emily Rodriguez",
    date: "March 14, 2024",
    readTime: "9 min read",
    image: "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg",
    category: "Anxiety"
  }
];

// Update the depression blog post to ensure it's visible

function App() {
  // Simple routing based on pathname
  const path = window.location.pathname;
  
  // Check for blog post routes
  const blogPostMatch = path.match(/^\/blog\/(\d+)$/);
  if (blogPostMatch) {
    const postId = parseInt(blogPostMatch[1]);
    const post = blogPosts.find(p => p.id === postId);
    if (post) {
      return (
        <div className="font-sans">
          <Navbar />
          <main>
            <BlogPostPage post={post} />
          </main>
          <Footer />
        </div>
      );
    }
  }

  return (
    <div className="font-sans">
      <Navbar />
      <main>
        {path === '/blog' ? <BlogPage /> : 
         path === '/intake' ? <IntakeFormPage /> : 
         path === '/screening' ? <ScreeningPage /> : 
         path === '/pricing' ? <PricingPage /> : 
         path === '/terms' ? <TermsPage /> : 
         path === '/privacy' ? <PrivacyPage /> : 
         path === '/accessibility' ? <AccessibilityPage /> : 
         path === '/services/adhd-screening' ? <ADHDScreeningPage /> : 
         path === '/services/depression-screening' ? <DepressionScreeningPage /> : 
         path === '/services/anxiety-screening' ? <AnxietyScreeningPage /> : 
         path === '/services/addiction-treatment' ? <AddictionTreatmentPage /> : 
         path === '/services/medication-tapering' ? <MedicationTaperingPage /> : 
         path === '/login' ? <LoginPage /> : 
         path === '/dashboard' ? <DashboardPage /> : 
         <HomePage />}
      </main>
      {path !== '/intake' && path !== '/dashboard' && <Footer />}
    </div>
  );
}

export default App;