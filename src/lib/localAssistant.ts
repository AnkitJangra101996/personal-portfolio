import { personalInfo, experience, skills, projects } from '../data';

export async function generateLocalResponse(query: string): Promise<string> {
  const lowerQuery = query.toLowerCase();

  // Simulate a slight network delay to make it feel more "conversational"
  await new Promise(resolve => setTimeout(resolve, 600));

  // Basic intent matching
  if (lowerQuery.match(/\b(hi|hello|hey|greetings)\b/)) {
    return `Hello! I'm Ankit's local assistant. You can ask me about his skills, experience, projects, or how to contact him.`;
  }

  if (lowerQuery.match(/\b(who are you|about|bio|who is ankit)\b/)) {
    return `${personalInfo.bio} Ankit is currently based in ${personalInfo.location}.`;
  }

  if (lowerQuery.match(/\b(skills|know|technologies|stack|tech|react|three)\b/)) {
    const topSkills = skills.slice(0, 5).map(s => s.name).join(', ');
    return `Ankit is highly skilled in modern frontend technologies, including ${topSkills}, and many more! Check out the Technical Arsenal section for the full 3D galaxy.`;
  }

  if (lowerQuery.match(/\b(projects|work|portfolio|built|made)\b/)) {
    const projectNames = projects.map(p => p.title).join(', ');
    return `Ankit has built some incredible things, including: ${projectNames}. You can see them all in the Selected Works section!`;
  }

  if (lowerQuery.match(/\b(experience|job|work history|role|company)\b/)) {
    const latestRole = experience[0];
    return `Ankit's most recent role was ${latestRole.role} at ${latestRole.company}. He has a strong track record of building high-performance web applications.`;
  }

  if (lowerQuery.match(/\b(contact|email|hire|reach|linkedin)\b/)) {
    return `You can reach Ankit directly at ${personalInfo.email} or connect on LinkedIn: ${personalInfo.social.linkedin}. He'd love to hear from you!`;
  }

  if (lowerQuery.match(/\b(resume|cv|download)\b/)) {
    return `You can download Ankit's resume by clicking the "Resume" button in the top navigation bar!`;
  }

  // Fallback
  return `I only know about Ankit's professional portfolio! You can ask me about his skills, projects, experience, or how to contact him.`;
}
