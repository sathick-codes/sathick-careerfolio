export const education = [
  {
    id: 'btech',
    institution: 'B.S. Abdur Rahman Crescent Institute of Science & Technology',
    degree: 'B.Tech Mechanical Engineering',
    duration: '2023 to 2027',
    detail: 'CGPA 9.26 (till 6th semester). President of the ASME BSACIST Student Section.',
    points: ['CGPA: 9.26 (till 6th semester)', 'Courses behind the projects: Advanced Machining Process, Design of Hydraulics & Pneumatics, Renewable Sources of Energy'],
    links: [{ label: 'ECM Alloy Intelligence', to: '/projects/ecm-alloy-intelligence' }, { label: 'Tesla Bladeless Turbine', to: '/projects/tesla-bladeless-turbine' }],
  },
  {
    id: 'hsc',
    institution: 'St. Joseph Higher Secondary School, Cuddalore',
    degree: 'Higher Secondary',
    duration: '2022 to 2023',
    detail: 'Overall 87.9%, Physics 98%, Chemistry 98%, Mathematics 91%.',
    points: ['Overall: 87.9%', 'Physics 98% · Chemistry 98% · Mathematics 91%'],
    links: [],
  },
]
// Shown on the home page (right column) to balance the experience list.
export const learning = {
  id: 'learning',
  institution: 'Continuing learning & memberships',
  degree: 'Courses, workshops and society membership',
  duration: '2024 to 2026',
  detail:
    'Coursera courses in Materials Science (UC Davis), Damping Strategies for NVH and Heavy Manufacturing Process & Systems (L&T EduTech); MATLAB Onramp; ISHRAE Student Member.',
  links: [{ label: 'View certifications', to: '/certifications' }],
}
