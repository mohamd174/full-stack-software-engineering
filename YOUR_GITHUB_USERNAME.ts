interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Mohamed Abdullahi",
  location: "Dadaab, Kenya",
  goals: [
    "Become a full-stack software engineer",
    "Improve my programming skills",
    "Learn cybersecurity",
    "Build useful software solutions"
  ],
  githubUrl: "https://github.com/YOUR_GITHUB_USERNAME"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}. I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
