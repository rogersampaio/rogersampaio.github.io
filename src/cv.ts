export type CareerEntry = {
  title: string
  organization: string
  dates: string
  description?: string
}

export const profile = {
  name: 'Roger Sampaio',
  role: 'Full Stack Engineer',
  location: 'Stockholm, Sweden',
  summary: 'I build web applications at BabyBjörn with React, TypeScript and Node.js.',
  github: 'https://github.com/rogersampaio',
  linkedin: 'https://www.linkedin.com/in/rogersampaio/',
  email: 'rogersampaio@gmail.com',
}

export const experience: CareerEntry[] = [
  {
    title: 'Full Stack Engineer',
    organization: 'BabyBjörn AB',
    dates: 'Feb 2024 – Present',
    description: 'I work across the frontend and backend with React, Gatsby, Tailwind CSS, Node.js and Azure.',
  },
  {
    title: 'Full Stack Engineer',
    organization: 'RAPP',
    dates: 'Nov 2018 – Dec 2023',
    description: 'Built backend services for the Mercedes-Benz online shop and developed its test-drive management system. Created the frontend for Kyowa Kirin Hub.',
  },
  {
    title: 'Senior Web Developer',
    organization: 'FGV',
    dates: 'Nov 2015 – Oct 2018',
    description: 'Developed the Atena enterprise application with AngularJS and SQL Server.',
  },
  {
    title: 'Web Developer',
    organization: 'Hoya Vision Care Brasil',
    dates: 'Jan 2015 – Oct 2015',
    description: 'Built the HoyaLab business portal with AngularJS and SQL Server.',
  },
  {
    title: 'Senior IT Consultant',
    organization: 'Quality Software',
    dates: 'Jun 2013 – Dec 2014',
    description: 'Maintained InfoGlobo’s internal website and helped design and build a new e-commerce application. Also worked on web development for Hoya Vision.',
  },
  {
    title: 'Junior Web Developer',
    organization: 'XP Investimentos',
    dates: 'Jan 2012 – May 2013',
    description: 'Developed an enterprise application and the public website for XP Investimentos.',
  },
  {
    title: 'Junior Web Developer',
    organization: 'Medgrupo',
    dates: 'Jan 2011 – Dec 2011',
    description: 'Developed Medgrupo’s website using the .NET Framework.',
  },
  {
    title: 'Junior Software Developer',
    organization: 'Convergência',
    dates: 'Sep 2009 – Jan 2011',
    description: 'Built desktop and web applications in C# and .NET and worked on ETL for business intelligence and data mining.',
  },
]

export const education: CareerEntry[] = [
  {
    title: 'BSc in Information Systems',
    organization: 'Federal University of the State of Rio de Janeiro (UNIRIO)',
    dates: '2005 – 2010',
  },
]

export const skills = [
  { area: 'Frontend', tools: 'React, Gatsby, TypeScript, JavaScript, Tailwind CSS, AngularJS' },
  { area: 'Backend', tools: 'Node.js, C#, .NET, ASP.NET Core, Razor' },
  { area: 'Data', tools: 'SQL Server, Oracle SQL Developer, ETL' },
  { area: 'Cloud and testing', tools: 'Microsoft Azure, Playwright' },
]
