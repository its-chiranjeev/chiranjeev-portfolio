import { educationData, certificationsData } from "@/data/education";
import { siteConfig } from "@/data/site";
import { skillsData } from "@/data/skills";
import { CertificationItem, EducationItem } from "@/types/education";
import { SiteConfig } from "@/types/site";
import { SkillCategory } from "@/types/skill";

export function getSiteConfig(): SiteConfig {
  return siteConfig;
}

export function getAllSkills(): SkillCategory[] {
  return skillsData;
}

export function getEducation(): EducationItem[] {
  return educationData;
}

export function getCertifications(): CertificationItem[] {
  return certificationsData;
}
