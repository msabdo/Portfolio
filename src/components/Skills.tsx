import React from 'react';

interface Skill {
  name: string;
  level: number;
  category: 'technical' | 'soft';
}

const Skills: React.FC = () => {
  const skills: Skill[] = [
    { name: 'JavaScript/TypeScript', level: 95, category: 'technical' },
    { name: 'React & Vue.js', level: 90, category: 'technical' },
    { name: 'Node.js & Express', level: 85, category: 'technical' },
    { name: 'Python & Django', level: 80, category: 'technical' },
    { name: 'AWS & Cloud Services', level: 85, category: 'technical' },
    { name: 'Docker & Kubernetes', level: 75, category: 'technical' },
    { name: 'PostgreSQL & MongoDB', level: 80, category: 'technical' },
    { name: 'CI/CD & DevOps', level: 85, category: 'technical' },
    { name: 'Team Leadership', level: 90, category: 'soft' },
    { name: 'Problem Solving', level: 95, category: 'soft' },
    { name: 'Communication', level: 85, category: 'soft' },
    { name: 'Project Management', level: 80, category: 'soft' }
  ];

  const technicalSkills = skills.filter(skill => skill.category === 'technical');
  const softSkills = skills.filter(skill => skill.category === 'soft');

  const SkillBar: React.FC<{ skill: Skill }> = ({ skill }) => (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-gray-900">{skill.name}</span>
        <span className="text-sm text-gray-600">{skill.level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical abilities and professional competencies
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Technical Skills</h3>
            <div className="bg-gray-50 rounded-lg p-8">
              {technicalSkills.map((skill, index) => (
                <SkillBar key={index} skill={skill} />
              ))}
            </div>
          </div>
          
          {/* Soft Skills */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Soft Skills</h3>
            <div className="bg-gray-50 rounded-lg p-8">
              {softSkills.map((skill, index) => (
                <SkillBar key={index} skill={skill} />
              ))}
            </div>
          </div>
        </div>
        
        {/* Additional Skills Tags */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Technologies & Tools</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Git', 'GitHub Actions', 'Jenkins', 'Terraform', 'Ansible', 'Redis', 'Elasticsearch',
              'GraphQL', 'REST APIs', 'Microservices', 'Serverless', 'Testing', 'Agile', 'Scrum'
            ].map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium hover:bg-blue-200 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;