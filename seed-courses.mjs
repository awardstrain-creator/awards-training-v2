import mysql from 'mysql2/promise';

const coursesData = [
  {
    code: 'AIL-001',
    title: 'AI Literacy for All',
    description: 'Comprehensive introduction to artificial intelligence fundamentals, including machine learning, large language models, prompt engineering, and evaluating AI output. Learn how AI is transforming industries and how to use AI tools responsibly.',
    type: 'certificate',
    deliveryMethod: 'online',
    duration: '4 weeks',
    price: '4500',
    instructor: 'AI Experts Team',
    learningOutcomes: 'Understand AI fundamentals and machine learning concepts, Master prompt engineering best practices, Evaluate AI output for accuracy and bias, Apply AI tools in professional contexts'
  },
  {
    code: 'GAI-001',
    title: 'Introduction to Generative AI',
    description: 'Explore the world of generative AI including ChatGPT, Claude, and other large language models. Learn how to leverage these tools for productivity and innovation.',
    type: 'short',
    deliveryMethod: 'online',
    duration: '2 weeks',
    price: '3000',
    instructor: 'AI Specialists',
    learningOutcomes: 'Understand generative AI capabilities and limitations, Effectively use ChatGPT and similar tools, Recognize ethical considerations, Apply generative AI to real-world problems'
  },
  {
    code: 'DLE-001',
    title: 'Digital Literacy Essentials',
    description: 'Master essential digital skills including cloud computing, cybersecurity basics, data privacy, and digital communication. Perfect for professionals transitioning to digital-first workplaces.',
    type: 'certificate',
    deliveryMethod: 'hybrid',
    duration: '6 weeks',
    price: '5500',
    instructor: 'Digital Skills Team',
    learningOutcomes: 'Navigate cloud platforms confidently, Understand cybersecurity fundamentals, Protect personal and organizational data, Communicate effectively in digital environments'
  },
  {
    code: 'AIH-001',
    title: 'AI in Human Resources (HR)',
    description: 'Learn how to leverage AI for HR functions including recruitment automation, employee analytics, performance management, and personalized learning & development. Gain practical skills from industry experts.',
    type: 'professional',
    deliveryMethod: 'online',
    duration: '5 weeks',
    price: '6500',
    instructor: 'HR AI Specialists',
    learningOutcomes: 'Use AI for recruitment and candidate screening, Implement employee analytics and insights, Optimize performance management with AI, Develop AI-driven L&D strategies, Maintain human-centered HR practices'
  },
  {
    code: 'AIF-001',
    title: 'AI in Finance & Banking',
    description: 'Discover how AI is transforming financial services. Learn about risk assessment, fraud detection, algorithmic trading, and financial forecasting using AI technologies.',
    type: 'professional',
    deliveryMethod: 'online',
    duration: '6 weeks',
    price: '7500',
    instructor: 'Finance AI Experts',
    learningOutcomes: 'Apply AI to financial analysis and forecasting, Implement fraud detection systems, Understand algorithmic trading basics, Assess financial risks using AI models, Comply with AI regulations in finance'
  },
  {
    code: 'AIB-001',
    title: 'AI in Business Strategy & Management',
    description: 'Executive-level course on integrating AI into business strategy. Learn how to identify AI opportunities, build AI strategies, and lead digital transformation initiatives.',
    type: 'professional',
    deliveryMethod: 'online',
    duration: '8 weeks',
    price: '8500',
    instructor: 'Business Strategy Experts',
    learningOutcomes: 'Develop AI strategies for competitive advantage, Identify AI opportunities in your industry, Lead organizational AI adoption, Measure AI ROI and impact, Navigate ethical and regulatory considerations'
  },
  {
    code: 'AIM-001',
    title: 'AI in Marketing & Sales',
    description: 'Leverage AI to transform marketing and sales. Learn about customer segmentation, personalization, predictive analytics, and AI-powered customer service.',
    type: 'professional',
    deliveryMethod: 'online',
    duration: '5 weeks',
    price: '6000',
    instructor: 'Marketing AI Specialists',
    learningOutcomes: 'Use AI for customer segmentation and targeting, Implement personalization at scale, Predict customer behavior and churn, Automate sales and marketing processes, Measure marketing effectiveness with AI'
  },
  {
    code: 'ZOM-001',
    title: 'Professional Zoom Mastery',
    description: 'Master Zoom for professional communication. Learn advanced features for hosting webinars, conducting meetings, recording sessions, and managing virtual events.',
    type: 'short',
    deliveryMethod: 'online',
    duration: '2 weeks',
    price: '2500',
    instructor: 'Zoom Experts',
    learningOutcomes: 'Set up and manage professional Zoom meetings, Host engaging webinars and virtual events, Use advanced Zoom features effectively, Record and share sessions professionally, Troubleshoot common Zoom issues'
  },
  {
    code: 'DCS-001',
    title: 'Digital Communication Skills',
    description: 'Develop essential digital communication skills for the modern workplace. Learn effective email communication, virtual presentations, remote collaboration, and digital etiquette.',
    type: 'certificate',
    deliveryMethod: 'hybrid',
    duration: '4 weeks',
    price: '4500',
    instructor: 'Communication Experts',
    learningOutcomes: 'Write professional digital communications, Deliver compelling virtual presentations, Collaborate effectively in remote teams, Manage digital distractions and focus, Build professional online presence'
  },
  {
    code: 'VMF-001',
    title: 'Virtual Meeting & Webinar Facilitation',
    description: 'Learn to facilitate engaging virtual meetings and webinars. Master techniques for audience engagement, interactive presentations, and virtual event management.',
    type: 'short',
    deliveryMethod: 'online',
    duration: '3 weeks',
    price: '3500',
    instructor: 'Facilitation Experts',
    learningOutcomes: 'Plan and execute effective virtual meetings, Engage remote audiences, Facilitate interactive webinars, Manage virtual event logistics, Handle technical challenges professionally'
  },
  {
    code: 'DLA-001',
    title: 'Data Literacy & Analytics',
    description: 'Understand data and analytics in the digital age. Learn to read data visualizations, interpret analytics, and make data-driven decisions without being a data scientist.',
    type: 'professional',
    deliveryMethod: 'online',
    duration: '6 weeks',
    price: '7000',
    instructor: 'Data Analytics Experts',
    learningOutcomes: 'Interpret data visualizations and dashboards, Understand statistical concepts, Make data-driven business decisions, Work effectively with data teams, Identify data quality issues'
  },
  {
    code: 'CSA-001',
    title: 'Cybersecurity Awareness for Professionals',
    description: 'Protect yourself and your organization from cyber threats. Learn about common attacks, password security, phishing, and best practices for digital safety.',
    type: 'certificate',
    deliveryMethod: 'online',
    duration: '3 weeks',
    price: '3500',
    instructor: 'Cybersecurity Experts',
    learningOutcomes: 'Recognize common cyber threats, Implement strong security practices, Identify and avoid phishing attacks, Protect sensitive information, Comply with security policies'
  },
  {
    code: 'CCF-001',
    title: 'Cloud Computing Fundamentals',
    description: 'Master cloud computing basics. Learn about cloud platforms (AWS, Azure, Google Cloud), cloud services, and how to leverage cloud technology for business.',
    type: 'certificate',
    deliveryMethod: 'online',
    duration: '4 weeks',
    price: '5500',
    instructor: 'Cloud Experts',
    learningOutcomes: 'Understand cloud computing concepts, Navigate major cloud platforms, Evaluate cloud solutions for business, Manage cloud resources effectively, Understand cloud security and compliance'
  },
  {
    code: 'RWE-001',
    title: 'Remote Work Excellence',
    description: 'Thrive in remote work environments. Learn time management, productivity tools, work-life balance, and how to build strong remote team relationships.',
    type: 'short',
    deliveryMethod: 'online',
    duration: '2 weeks',
    price: '2500',
    instructor: 'Remote Work Specialists',
    learningOutcomes: 'Optimize your remote work setup, Manage time and productivity effectively, Use remote collaboration tools, Maintain work-life balance, Build connections in remote teams'
  },
  {
    code: 'DPM-001',
    title: 'Digital Project Management',
    description: 'Manage projects in digital environments. Learn agile methodologies, digital project management tools, and how to lead distributed teams effectively.',
    type: 'professional',
    deliveryMethod: 'online',
    duration: '6 weeks',
    price: '6500',
    instructor: 'Project Management Experts',
    learningOutcomes: 'Apply agile project management, Use digital project management tools, Lead distributed teams, Manage digital project risks, Deliver projects on time and budget'
  },
  {
    code: 'ACC-001',
    title: 'AI for Content Creation',
    description: 'Use AI to create content more efficiently. Learn about AI writing assistants, image generation, video creation, and content optimization tools.',
    type: 'short',
    deliveryMethod: 'online',
    duration: '3 weeks',
    price: '4000',
    instructor: 'Content Creation Experts',
    learningOutcomes: 'Use AI writing tools effectively, Generate images with AI, Create videos with AI assistance, Optimize content for search and engagement, Maintain authenticity with AI-generated content'
  },
  {
    code: 'ACS-001',
    title: 'AI for Customer Service Excellence',
    description: 'Enhance customer service with AI. Learn about chatbots, AI-powered support systems, sentiment analysis, and customer experience optimization.',
    type: 'professional',
    deliveryMethod: 'online',
    duration: '4 weeks',
    price: '5500',
    instructor: 'Customer Service Experts',
    learningOutcomes: 'Implement AI chatbots and virtual assistants, Use sentiment analysis for customer insights, Personalize customer experiences, Automate routine support tasks, Maintain human touch in AI-powered service'
  },
  {
    code: 'MLB-001',
    title: 'Machine Learning Basics for Business',
    description: 'Understand machine learning without deep coding. Learn ML concepts, algorithms, and how to work with data scientists and ML specialists.',
    type: 'professional',
    deliveryMethod: 'online',
    duration: '7 weeks',
    price: '8000',
    instructor: 'Machine Learning Experts',
    learningOutcomes: 'Understand machine learning concepts, Recognize ML use cases in business, Work effectively with ML teams, Evaluate ML models and results, Understand ML ethics and bias'
  },
  {
    code: 'DLA-002',
    title: 'Digital Leadership for the AI Era',
    description: 'Lead organizations through digital transformation. Learn change management, building digital culture, and leading teams in the age of AI.',
    type: 'professional',
    deliveryMethod: 'hybrid',
    duration: '8 weeks',
    price: '9000',
    instructor: 'Leadership Experts',
    learningOutcomes: 'Lead digital transformation initiatives, Build digital-first organizational culture, Manage change in digital environments, Develop digital skills in teams, Navigate ethical AI leadership'
  },
  {
    code: 'PDD-001',
    title: 'Professional Development in the Digital Age',
    description: 'Future-proof your career. Learn continuous learning strategies, personal branding, networking in digital spaces, and career planning in the AI era.',
    type: 'certificate',
    deliveryMethod: 'online',
    duration: '5 weeks',
    price: '5500',
    instructor: 'Career Development Experts',
    learningOutcomes: 'Develop continuous learning habits, Build professional online presence, Network effectively in digital spaces, Plan career growth in digital economy, Adapt to industry changes'
  }
];

async function seedCourses() {
  const connection = await mysql.createConnection(process.env.DATABASE_URL);
  
  try {
    console.log('Starting to seed courses...');
    
    for (const course of coursesData) {
      const query = `
        INSERT INTO courses (code, title, description, type, deliveryMethod, duration, price, instructor, learningOutcomes, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
      `;
      
      const values = [
        course.code,
        course.title,
        course.description,
        course.type,
        course.deliveryMethod,
        course.duration,
        course.price,
        course.instructor,
        course.learningOutcomes
      ];
      
      try {
        await connection.execute(query, values);
        console.log(`✓ Added course: ${course.title}`);
      } catch (error) {
        console.error(`✗ Failed to add course ${course.title}:`, error.message);
      }
    }
    
    console.log('\n✓ All courses seeded successfully!');
  } catch (error) {
    console.error('Error seeding courses:', error);
  } finally {
    await connection.end();
  }
}

seedCourses();
