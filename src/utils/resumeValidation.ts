import { ResumeBuilderState, FormValidation } from '@/types/resumeBuilder';

/**
 * Validates personal information form data
 * @param personalInfo - Personal information object
 * @returns Validation result with errors and warnings
 */
export function validatePersonalInfo(personalInfo: ResumeBuilderState['resumeData']['personalInfo']): FormValidation {
  const errors: Record<string, string> = {};
  const warnings: Record<string, string> = {};

  if (!personalInfo?.name?.trim()) {
    errors.name = 'Full name is required';
  } else if (personalInfo.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!personalInfo?.email?.trim()) {
    errors.email = 'Email address is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personalInfo.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!personalInfo?.phone?.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(personalInfo.phone.replace(/[\s\-\(\)]/g, ''))) {
    errors.phone = 'Please enter a valid phone number';
  }

  if (!personalInfo?.location?.trim()) {
    warnings.location = 'Location helps employers understand your availability';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    warnings
  };
}

/**
 * Validates work experience entries
 * @param experience - Array of experience entries
 * @returns Validation result
 */
export function validateExperience(experience: ResumeBuilderState['resumeData']['experience']): FormValidation {
  const errors: Record<string, string> = {};
  const warnings: Record<string, string> = {};

  if (!experience || experience.length === 0) {
    errors.experience = 'At least one work experience entry is required';
  } else {
    experience.forEach((exp, index) => {
      if (!exp.position?.trim()) {
        errors[`experience_${index}_position`] = `Position is required for experience ${index + 1}`;
      }
      if (!exp.company?.trim()) {
        errors[`experience_${index}_company`] = `Company is required for experience ${index + 1}`;
      }
      if (!exp.startDate) {
        errors[`experience_${index}_startDate`] = `Start date is required for experience ${index + 1}`;
      }
      if (!exp.description || exp.description.length === 0) {
        warnings[`experience_${index}_description`] = `Consider adding 3-5 bullet points describing your achievements in experience ${index + 1}`;
      }
    });

    if (experience.length < 2) {
      warnings.experience = 'Consider adding more work experience (recommended: 2-4 positions)';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    warnings
  };
}

/**
 * Validates education entries
 * @param education - Array of education entries
 * @returns Validation result
 */
export function validateEducation(education: ResumeBuilderState['resumeData']['education']): FormValidation {
  const errors: Record<string, string> = {};
  const warnings: Record<string, string> = {};

  if (!education || education.length === 0) {
    errors.education = 'At least one education entry is required';
  } else {
    education.forEach((edu, index) => {
      if (!edu.degree?.trim()) {
        errors[`education_${index}_degree`] = `Degree is required for education ${index + 1}`;
      }
      if (!edu.institution?.trim()) {
        errors[`education_${index}_institution`] = `Institution is required for education ${index + 1}`;
      }
      if (!edu.graduationDate) {
        errors[`education_${index}_graduationDate`] = `Graduation date is required for education ${index + 1}`;
      }
    });
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    warnings
  };
}

/**
 * Validates skills array
 * @param skills - Array of skill strings
 * @returns Validation result
 */
export function validateSkills(skills: string[]): FormValidation {
  const errors: Record<string, string> = {};
  const warnings: Record<string, string> = {};

  if (!skills || skills.length === 0) {
    errors.skills = 'At least one skill is required';
  } else if (skills.length < 5) {
    warnings.skills = 'Consider adding more skills (recommended: 8-15 skills)';
  } else if (skills.length > 20) {
    warnings.skills = 'Consider reducing skills to focus on most relevant ones';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    warnings
  };
}

/**
 * Performs ATS (Applicant Tracking System) optimization checks
 * @param state - Complete resume builder state
 * @returns Validation result with ATS optimization suggestions
 */
export function validateATSOptimization(state: ResumeBuilderState): FormValidation {
  const errors: Record<string, string> = {};
  const warnings: Record<string, string> = {};

  const { personalInfo, summary, experience, education, skills } = state.resumeData;

  // Combine all text for analysis
  const allText = [
    personalInfo?.name || '',
    summary || '',
    ...(experience || []).flatMap(exp => [exp.position, exp.company, ...(exp.description || [])]),
    ...(education || []).flatMap(edu => [edu.degree, edu.field, edu.institution]),
    ...(skills || [])
  ].join(' ').toLowerCase();

  // Check for action verbs
  const hasActionVerbs = /\b(achieved|managed|led|developed|created|improved|increased|reduced|implemented|designed|coordinated|supervised|analyzed|optimized|streamlined)\b/.test(allText);
  if (!hasActionVerbs) {
    warnings.ats_optimization = 'Consider using action verbs (achieved, managed, led, etc.) for better ATS compatibility';
  }

  // Check for quantifiable achievements
  const hasQuantifiableAchievements = /\b(\d+%|\d+\$|\d+ percent|\d+ dollars|\d+ users|\d+ customers)\b/.test(allText);
  if (!hasQuantifiableAchievements) {
    warnings.quantifiable_achievements = 'Consider adding quantifiable achievements (percentages, numbers, metrics) to strengthen your resume';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    warnings
  };
}

/**
 * Comprehensive validation for the entire resume
 * @param state - Complete resume builder state
 * @returns Complete validation result
 */
export function validateResume(state: ResumeBuilderState): FormValidation {
  const validations = [
    validatePersonalInfo(state.resumeData.personalInfo),
    validateExperience(state.resumeData.experience || []),
    validateEducation(state.resumeData.education || []),
    validateSkills(state.resumeData.skills || []),
    validateATSOptimization(state)
  ];

  // Check template selection
  const templateValidation: FormValidation = {
    isValid: !!state.selectedTemplate,
    errors: state.selectedTemplate ? {} : { template: 'Please select a resume template' },
    warnings: {}
  };

  validations.push(templateValidation);

  // Combine all validations
  const combinedErrors = validations.reduce((acc, validation) => ({ ...acc, ...validation.errors }), {});
  const combinedWarnings = validations.reduce((acc, validation) => ({ ...acc, ...validation.warnings }), {});

  return {
    isValid: Object.keys(combinedErrors).length === 0,
    errors: combinedErrors,
    warnings: combinedWarnings
  };
}