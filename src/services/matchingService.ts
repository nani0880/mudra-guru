// Student-Mentor Matching Algorithm
export interface Student {
  id: string;
  name: string;
  email: string;
  danceForm: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  goals: string[];
  preferredSchedule: string[];
  budget: number;
  location: string;
  learningStyle: 'Visual' | 'Kinesthetic' | 'Auditory' | 'Mixed';
  experience: number; // months
  availability: {
    weekdays: string[];
    weekends: string[];
  };
}

export interface Mentor {
  id: string;
  name: string;
  email: string;
  specializations: string[];
  experience: number; // years
  hourlyRate: number;
  rating: number;
  totalStudents: number;
  bio: string;
  teachingStyle: string[];
  availability: {
    weekdays: string[];
    weekends: string[];
  };
  location: string;
  languages: string[];
  certifications: string[];
  completedSessions: number;
}

export interface MatchResult {
  mentor: Mentor;
  compatibilityScore: number;
  reasons: string[];
  estimatedCost: number;
  scheduleMatch: boolean;
}

export class MatchingService {
  // Calculate compatibility score between student and mentor
  static calculateCompatibility(student: Student, mentor: Mentor): MatchResult {
    let score = 0;
    const reasons: string[] = [];
    let totalWeight = 0;

    // 1. Dance Form Match (30% weight)
    const danceFormWeight = 30;
    totalWeight += danceFormWeight;
    if (mentor.specializations.includes(student.danceForm)) {
      score += danceFormWeight;
      reasons.push(`Specializes in ${student.danceForm}`);
    } else {
      score += danceFormWeight * 0.3; // Partial match if mentor teaches similar forms
      reasons.push(`Teaches related dance forms`);
    }

    // 2. Experience Level Match (25% weight)
    const experienceWeight = 25;
    totalWeight += experienceWeight;
    const experienceMatch = this.calculateExperienceMatch(student, mentor);
    score += experienceWeight * experienceMatch;
    if (experienceMatch > 0.8) {
      reasons.push(`Perfect experience level match`);
    } else if (experienceMatch > 0.6) {
      reasons.push(`Good experience level match`);
    }

    // 3. Budget Compatibility (20% weight)
    const budgetWeight = 20;
    totalWeight += budgetWeight;
    const budgetMatch = this.calculateBudgetMatch(student.budget, mentor.hourlyRate);
    score += budgetWeight * budgetMatch;
    if (budgetMatch > 0.8) {
      reasons.push(`Within your budget range`);
    } else if (budgetMatch > 0.6) {
      reasons.push(`Slightly above budget but good value`);
    }

    // 4. Schedule Compatibility (15% weight)
    const scheduleWeight = 15;
    totalWeight += scheduleWeight;
    const scheduleMatch = this.calculateScheduleMatch(student.availability, mentor.availability);
    score += scheduleWeight * scheduleMatch;
    if (scheduleMatch > 0.7) {
      reasons.push(`Schedule matches perfectly`);
    } else if (scheduleMatch > 0.4) {
      reasons.push(`Partial schedule overlap`);
    }

    // 5. Learning Style Match (10% weight)
    const learningStyleWeight = 10;
    totalWeight += learningStyleWeight;
    const learningStyleMatch = this.calculateLearningStyleMatch(student.learningStyle, mentor.teachingStyle);
    score += learningStyleWeight * learningStyleMatch;
    if (learningStyleMatch > 0.7) {
      reasons.push(`Teaching style matches your learning preference`);
    }

    const finalScore = Math.round((score / totalWeight) * 100);
    const estimatedCost = mentor.hourlyRate * 4; // Assuming 4 sessions per month

    return {
      mentor,
      compatibilityScore: finalScore,
      reasons,
      estimatedCost,
      scheduleMatch: scheduleMatch > 0.4
    };
  }

  // Find best matches for a student
  static findMatches(student: Student, mentors: Mentor[], limit: number = 5): MatchResult[] {
    const matches = mentors.map(mentor => 
      this.calculateCompatibility(student, mentor)
    );

    // Sort by compatibility score (descending)
    matches.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

    // Filter out mentors with very low compatibility
    const filteredMatches = matches.filter(match => match.compatibilityScore >= 40);

    return filteredMatches.slice(0, limit);
  }

  // Calculate experience level compatibility
  private static calculateExperienceMatch(student: Student, mentor: Mentor): number {
    const studentExperience = student.experience;
    const mentorExperience = mentor.experience * 12; // Convert years to months

    // Ideal: mentor has 2-5x more experience than student
    const idealRatio = 3;
    const actualRatio = mentorExperience / Math.max(studentExperience, 1);

    if (actualRatio >= 2 && actualRatio <= 5) {
      return 1.0; // Perfect match
    } else if (actualRatio >= 1.5 && actualRatio <= 7) {
      return 0.8; // Good match
    } else if (actualRatio >= 1 && actualRatio <= 10) {
      return 0.6; // Acceptable match
    } else {
      return 0.3; // Poor match
    }
  }

  // Calculate budget compatibility
  private static calculateBudgetMatch(studentBudget: number, mentorRate: number): number {
    if (studentBudget >= mentorRate) {
      return 1.0; // Perfect match
    } else if (studentBudget >= mentorRate * 0.8) {
      return 0.8; // Good match (within 20%)
    } else if (studentBudget >= mentorRate * 0.6) {
      return 0.6; // Acceptable match (within 40%)
    } else {
      return 0.2; // Poor match
    }
  }

  // Calculate schedule compatibility
  private static calculateScheduleMatch(
    studentAvailability: Student['availability'],
    mentorAvailability: Mentor['availability']
  ): number {
    let matches = 0;
    let totalSlots = 0;

    // Check weekday availability
    studentAvailability.weekdays.forEach(studentSlot => {
      totalSlots++;
      if (mentorAvailability.weekdays.includes(studentSlot)) {
        matches++;
      }
    });

    // Check weekend availability
    studentAvailability.weekends.forEach(studentSlot => {
      totalSlots++;
      if (mentorAvailability.weekends.includes(studentSlot)) {
        matches++;
      }
    });

    return totalSlots > 0 ? matches / totalSlots : 0;
  }

  // Calculate learning style compatibility
  private static calculateLearningStyleMatch(
    studentStyle: Student['learningStyle'],
    mentorStyles: string[]
  ): number {
    const styleMapping: Record<string, string[]> = {
      'Visual': ['Visual demonstrations', 'Video analysis', 'Mirror work'],
      'Kinesthetic': ['Hands-on practice', 'Physical corrections', 'Movement-based learning'],
      'Auditory': ['Verbal instructions', 'Rhythm training', 'Music-based learning'],
      'Mixed': ['Comprehensive approach', 'Multi-sensory learning', 'Adaptive teaching']
    };

    const studentPreferredStyles = styleMapping[studentStyle] || [];
    const matches = studentPreferredStyles.filter(style => 
      mentorStyles.some(mentorStyle => 
        mentorStyle.toLowerCase().includes(style.toLowerCase())
      )
    ).length;

    return studentPreferredStyles.length > 0 ? matches / studentPreferredStyles.length : 0.5;
  }

  // Get mentor recommendations based on student preferences
  static getRecommendations(student: Student, mentors: Mentor[]): {
    topMatches: MatchResult[];
    budgetFriendly: MatchResult[];
    highlyRated: MatchResult[];
    nearby: MatchResult[];
  } {
    const allMatches = this.findMatches(student, mentors, 10);

    return {
      topMatches: allMatches.slice(0, 3),
      budgetFriendly: allMatches
        .filter(match => match.estimatedCost <= student.budget)
        .slice(0, 3),
      highlyRated: allMatches
        .filter(match => match.mentor.rating >= 4.5)
        .slice(0, 3),
      nearby: allMatches
        .filter(match => match.mentor.location === student.location)
        .slice(0, 3)
    };
  }
}
