import Image from 'next/image';
import { Image as Img } from 'lucide-react';
import { ChevronRight, Link } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { url } from 'inspector';

// Enhanced project content array with Hemanth's projects
const PROJECT_CONTENT = [
  {
    title: 'Sentimental Analysis for Apple Store Reviews',
    description:
      'Developed an end-to-end NLP pipeline using BERT for sentiment analysis of app reviews, achieving 92% accuracy in classifying positive/neutral/negative feedback. Engineered text preprocessing system handling 17,000+ reviews with interactive Tableau dashboard.',
    techStack: [
      'Python',
      'BERT',
      'NLTK',
      'SpaCy',
      'Flask',
      'Tableau',
      'Machine Learning',
      'NLP',
      'CI/CD'
    ],
    date: 'Nov 2024 - Present',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/Hemanth1101/Sentimental-Analysis-for-Apple-Store-Reviews',
      },
      {
        name: 'Live Demo',
        url: 'https://github.com/Hemanth1101/Sentimental-Analysis-for-Apple-Store-Reviews',
      }
    ],
    images: [
      {
        src: '/datai1.png',
        alt: 'Sentiment Analysis Dashboard',
      },
      {
        src: '/datai2.png',
        alt: 'BERT Model Training',
      },
      {
        src: '/datai3.png',
        alt: 'Text Processing Pipeline',
      },
      {
        src: '/datai4.png',
        alt: 'Results Visualization',
      },
    ],
  },
  {
    title: 'AWS Architecture for Gaming',
    description:
      'Architected a modern microservices gaming platform with secure identity management, RESTful APIs, and comprehensive monitoring. Implemented ETL pipeline using AWS Glue and achieved 60% performance improvement.',
    techStack: [
      'AWS',
      'Python',
      'Java',
      'Node.js',
      'MongoDB',
      'AWS Glue',
      'Lambda',
      'API Gateway',
      'DynamoDB'
    ],
    date: 'Aug 2024 - Nov 2024',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/Hemanth1101/AWS-for-Gaming',
      },
      {
        name: 'Architecture',
        url: 'https://github.com/Hemanth1101/AWS-for-Gaming',
      }
    ],
    images: [
      {
        src: '/defai1.png',
        alt: 'Gaming Architecture',
      },
      {
        src: '/defai2.png',
        alt: 'Microservices Design',
      },
      {
        src: '/defai3.png',
        alt: 'AWS Services',
      },
      {
        src: '/defai4.jpeg',
        alt: 'Performance Metrics',
      },
    ],
  },
  {
    title: 'AWS Architecture for Cinemark',
    description:
      'Designed scalable, secure, and AI-powered solution for Cinemark Movie Theatres enabling high availability, AI-powered recommendations, and smart theatre automation using AWS IoT and Rekognition.',
    techStack: [
      'AWS',
      'SageMaker',
      'Personalize AI',
      'IoT',
      'Rekognition',
      'Route 53',
      'CloudFront',
      'Lambda',
      'DynamoDB'
    ],
    date: 'Apr 2024 - Jul 2024',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/Hemanth1101/AWS-architecture-for-Cinemark',
      },
      {
        name: 'Architecture',
        url: 'https://github.com/Hemanth1101/AWS-architecture-for-Cinemark',
      }
    ],
    images: [
      {
        src: '/trans1.png',
        alt: 'Cinemark Architecture',
      },
      {
        src: '/trans2.png',
        alt: 'AI Recommendations',
      },
      {
        src: '/trans3.png',
        alt: 'Smart Automation',
      },
      {
        src: '/trans4.png',
        alt: 'Scalable Design',
      },
    ],
  },
  {
    title: 'AI-powered Inventory Management System',
    description:
      'Designed AWS architecture for small businesses like restaurants and retail shops, providing scalable, secure, and cost-effective solutions for inventory management and business operations.',
    techStack: [
      'AWS',
      'S3',
      'DynamoDB',
      'AWS Glue',
      'Lambda',
      'CloudFormation',
      'Cost Optimization',
      'Scalability'
    ],
    date: 'Jan 2024 - Mar 2024',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/Hemanth1101/aws-architecture-for-small-business',
      },
      {
        name: 'Documentation',
        url: 'https://github.com/Hemanth1101/aws-architecture-for-small-business',
      }
    ],
    images: [
      {
        src: '/fitgear1.png',
        alt: 'Inventory System',
      },
      {
        src: '/fitgear2.png',
        alt: 'Business Operations',
      },
    ],
  },
  {
    title: 'Diabetes Diagnosis Prediction',
    description:
      'Developed a predictive model for diabetes diagnosis using NIDDK dataset with 95% prediction accuracy. Implemented KNN Imputation and Random Forest Classifier for medical data analysis.',
    techStack: [
      'Python',
      'Machine Learning',
      'Random Forest',
      'KNN Imputation',
      'Statistical Analysis',
      'Medical Data',
      'Healthcare AI'
    ],
    date: 'Sep 2023 - Dec 2023',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/Hemanth1101',
      },
      {
        name: 'Research Paper',
        url: 'https://github.com/Hemanth1101',
      }
    ],
    images: [
      {
        src: '/minishell1.png',
        alt: 'Diabetes Prediction Model',
      },
    ],
  },
  {
    title: 'HR Analytics Dashboard',
    description:
      'Enhanced HR operations by cleaning data and improving data quality for 1,470 employees. Conducted correlation analysis to optimize HR strategies, resulting in 15% improvement in management strategies.',
    techStack: [
      'Python',
      'Power BI',
      'Microsoft Excel',
      'Statistical Analysis',
      'Data Visualization',
      'HR Analytics'
    ],
    date: 'Sep 2023 - Jan 2024',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/Hemanth1101',
      },
      {
        name: 'Dashboard',
        url: 'https://github.com/Hemanth1101',
      }
    ],
    images: [
      {
        src: '/oldport1.png',
        alt: 'HR Analytics Dashboard',
      },
      {
        src: '/oldport2.png',
        alt: 'Employee Insights',
      },
    ],
  }
];

// Define interface for project prop
interface ProjectProps {
  title: string;
  description?: string;
  techStack?: string[];
  date?: string;
  links?: { name: string; url: string }[];
  images?: { src: string; alt: string }[];
}

const ProjectContent = ({ project }: { project: ProjectProps }) => {
  // Find the matching project data
  const projectData = PROJECT_CONTENT.find((p) => p.title === project.title);

  if (!projectData) {
    return <div>Project details not available</div>;
  }

  return (
    <div className="space-y-10">
      {/* Header section with description */}
      <div className="rounded-3xl bg-[#F5F5F7] p-8 dark:bg-[#1D1D1F]">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
            <span>{projectData.date}</span>
          </div>

          <p className="text-secondary-foreground font-sans text-base leading-relaxed md:text-lg">
            {projectData.description}
          </p>

          {/* Tech stack */}
          <div className="pt-4">
            <h3 className="mb-3 text-sm tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {projectData.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="rounded-full bg-neutral-200 px-3 py-1 text-sm text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Links section */}
      {projectData.links && projectData.links.length > 0 && (
        <div className="mb-24">
          <div className="px-6 mb-4 flex items-center gap-2">
            <h3 className="text-sm tracking-wide text-neutral-500 dark:text-neutral-400">
              Links
            </h3>
            <Link className="text-muted-foreground w-4" />
          </div>
          <Separator className="my-4" />
          <div className="space-y-3">
            {projectData.links.map((link, index) => (
                <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#F5F5F7] flex items-center justify-between rounded-xl p-4 transition-colors hover:bg-[#E5E5E7] dark:bg-neutral-800 dark:hover:bg-neutral-700"
                >
                <span className="font-light capitalize">{link.name}</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
            ))}
          </div>
        </div>
      )}

      {/* Images gallery */}
      {projectData.images && projectData.images.length > 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {projectData.images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-video overflow-hidden rounded-2xl"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Main data export with updated content
export const data = [
  {
    category: 'Data Science',
    title: 'Sentimental Analysis for Apple Store Reviews',
    src: '/datai1.png',
    content: <ProjectContent project={{ title: 'Sentimental Analysis for Apple Store Reviews' }} />,
  },
  {
    category: 'Cloud Computing',
    title: 'AWS Architecture for Gaming',
    src: '/defai1.png',
    content: <ProjectContent project={{ title: 'AWS Architecture for Gaming' }} />,
  },
  {
    category: 'Cloud Computing',
    title: 'AWS Architecture for Cinemark',
    src: '/trans1.png',
    content: <ProjectContent project={{ title: 'AWS Architecture for Cinemark' }} />,
  },
  {
    category: 'Cloud Computing',
    title: 'AI-powered Inventory Management System',
    src: '/fitgear1.png',
    content: <ProjectContent project={{ title: 'AI-powered Inventory Management System' }} />,
  },
  {
    category: 'Machine Learning',
    title: 'Diabetes Diagnosis Prediction',
    src: '/minishell1.png',
    content: <ProjectContent project={{ title: 'Diabetes Diagnosis Prediction' }} />,
  },
  {
    category: 'Data Science',
    title: 'HR Analytics Dashboard',
    src: '/oldport1.png',
    content: <ProjectContent project={{ title: 'HR Analytics Dashboard' }} />,
  },
];
