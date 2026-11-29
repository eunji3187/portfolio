import db from './db.json'

export const { profile, skills, projectTypes, activities, activityCategories, career, careerCategories } = db
export const projects = db.projects.slice(0, 4)

export function getSkills(ids) {
  return ids.map(id => skills.find(skill => skill.id === id)).filter(Boolean)
}

export function getProjectType(id) {
  return projectTypes.find(type => type.id === id)?.label ?? id
}
