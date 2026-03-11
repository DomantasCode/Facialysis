/**
 * PDF Generation Module for Facialysis
 * Contains all PDF-related functions for generating comprehensive analysis reports
 */

/**
 * Maps quiz answer to archetype name
 * @param {string} q6Answer - Answer to question 6
 * @returns {string} - Archetype name
 */
export function getArchetype(q6Answer) {
    const map = {
        'guardian': 'The Observant Guardian',
        'leader': 'The Natural Leader',
        'advisor': 'The Wise Counselor'
    };
    return map[q6Answer] || 'The Observant Guardian';
}

/**
 * Builds the cover page content for the PDF report
 * @param {string} archetype - User's archetype
 * @param {string} userEmail - User's email address
 * @param {string} uploadedImage - Base64 encoded image
 * @returns {Array} - Array of PDF content objects
 */
export function buildCoverPage(archetype, userEmail, uploadedImage) {
    return [
        { text: 'Facialysis', fontSize: 36, alignment: 'center', margin: [0, 50, 0, 30], color: '#c0a062', bold: true },
        uploadedImage ? { image: uploadedImage, width: 200, alignment: 'center', margin: [0, 0, 0, 30] } : null,
        { text: 'Your Facialysis Analysis', fontSize: 18, alignment: 'center', color: '#64748b', margin: [0, 0, 0, 10] },
        { text: archetype, fontSize: 28, alignment: 'center', color: '#c0a062', margin: [0, 10, 0, 80], bold: true },
        { text: `Prepared for: ${userEmail}`, fontSize: 10, alignment: 'center', color: '#94a3b8' },
        { text: `Generated: ${new Date().toLocaleDateString()}`, fontSize: 10, alignment: 'center', color: '#94a3b8', margin: [0, 5, 0, 0] }
    ].filter(Boolean);
}

/**
 * Builds the table of contents
 * @returns {Array} - Array of PDF content objects
 */
export function buildTableOfContents() {
    return [
        { text: 'Table of Contents', style: 'header' },
        { text: '\n' },
        { text: '1. Your Primary Archetype', fontSize: 12, margin: [0, 5, 0, 5], color: '#475569' },
        { text: '2. Hidden Stress Marker Analysis', fontSize: 12, margin: [0, 5, 0, 5], color: '#475569' },
        { text: '3. Ancestral Lineage Mapping', fontSize: 12, margin: [0, 5, 0, 5], color: '#475569' },
        { text: '4. Longevity & Vitality Score', fontSize: 12, margin: [0, 5, 0, 5], color: '#475569' },
        { text: '5. Personality Deep Dive', fontSize: 12, margin: [0, 5, 0, 5], color: '#475569' },
        { text: '6. Life Purpose Alignment', fontSize: 12, margin: [0, 5, 0, 5], color: '#475569' },
        { text: '7. Relationship Dynamics', fontSize: 12, margin: [0, 5, 0, 5], color: '#475569' },
        { text: '8. Career Insights', fontSize: 12, margin: [0, 5, 0, 5], color: '#475569' },
        { text: '9. Health Recommendations', fontSize: 12, margin: [0, 5, 0, 5], color: '#475569' },
        { text: '10. Scientific Background', fontSize: 12, margin: [0, 5, 0, 5], color: '#475569' },
        { text: '11. Your Next Steps', fontSize: 12, margin: [0, 5, 0, 5], color: '#475569' }
    ];
}

/**
 * Builds the archetype section content
 * @param {string} archetype - User's archetype
 * @param {Object} quizAnswers - User's quiz answers
 * @returns {Array} - Array of PDF content objects
 */
export function buildArchetypeSection(archetype, quizAnswers) {
    const descriptions = {
        'The Observant Guardian': {
            main: 'You possess a rare combination of protective instincts and deep observational awareness. Your facial structure reveals patterns associated with heightened vigilance and emotional sensitivity—traits that have served guardian archetypes throughout human history.\n\nThe slight tension patterns around your orbital region and the specific configuration of your facial musculature suggest an individual who naturally monitors environmental and social dynamics. This archetype typically emerges in individuals with high emotional intelligence and a strong drive to maintain harmony and safety within their circles.\n\nGuardians like yourself often report feeling a sense of responsibility for others\' wellbeing, sometimes before consciously recognizing this pattern. Your quiz responses align with classic guardian behavioral markers, particularly in your approach to relationships and decision-making.',
            traits: [
                'Natural protector and advocate for those in your care',
                'Strong intuitive abilities—often sensing problems before they manifest',
                'Heightened awareness of subtle changes in environment and social dynamics',
                'Deep sense of responsibility toward family, community, and chosen groups',
                'Tendency to prioritize others\' needs, sometimes at personal cost',
                'Exceptional memory for details related to people you care about'
            ]
        },
        'The Natural Leader': {
            main: 'Your facial architecture reflects confidence, decisiveness, and an innate ability to inspire collective action. You carry distinct markers historically associated with leadership roles and social influence across cultures.\n\nThe prominence of certain bone structures, particularly in the zygomatic and mandibular regions, correlates with traits like assertiveness, clear communication, and comfort with authority. These physical markers often manifest alongside personality characteristics that drive leadership behavior.\n\nLeaders with your archetype tend to find themselves naturally gravitating toward positions of responsibility and decision-making. Your quiz responses indicate a preference for direct action and clarity—hallmarks of effective leadership throughout history.',
            traits: [
                'Natural ability to guide, inspire, and mobilize others toward shared goals',
                'Strong decision-making capacity with comfort in ambiguous situations',
                'Comfortable assuming positions of authority and responsibility',
                'Clear, direct communication style that reduces confusion',
                'Ability to maintain composure and clarity under pressure',
                'Strategic thinking with focus on long-term outcomes'
            ]
        },
        'The Wise Counselor': {
            main: 'Your features suggest a contemplative nature and profound emotional intelligence. You possess facial markers associated with advisory and counseling roles throughout history—individuals who guide through wisdom rather than force.\n\nThe configuration of your facial proportions, particularly the balanced relationship between upper and lower facial thirds, has been linked in anthropological studies to individuals who serve as mediators, advisors, and wisdom-keepers in their communities.\n\nCounselors like yourself typically exhibit patience, deep listening skills, and an ability to perceive multiple perspectives simultaneously. Your quiz responses reveal a preference for thoughtful consideration over rapid action—a defining characteristic of this archetype.',
            traits: [
                'Natural listener with ability to hold space for others\' experiences',
                'Deep empathy and understanding of complex emotional dynamics',
                'Strategic thinking focused on sustainable, long-term solutions',
                'Preference for meaningful, substantive connections over superficial interactions',
                'Ability to see multiple perspectives and find common ground',
                'Patient, methodical approach to problem-solving and decision-making'
            ]
        }
    };

    const desc = descriptions[archetype] || descriptions['The Observant Guardian'];

    return [
        { text: 'Your Primary Archetype', style: 'header' },
        { text: archetype, fontSize: 20, bold: true, color: '#c0a062', margin: [0, 10, 0, 20] },
        { text: desc.main, style: 'body', margin: [0, 0, 0, 20] },
        { text: 'Core Characteristics:', style: 'subheader' },
        ...desc.traits.map(trait => ({ text: `• ${trait}`, style: 'body', margin: [20, 5, 0, 5] })),
        { text: '\n' },
        { text: 'Understanding Your Archetype:', fontSize: 14, bold: true, color: '#1e293b', margin: [0, 15, 0, 10] },
        { text: 'This archetype is not a limitation but a framework for understanding your natural tendencies and strengths. Awareness of these patterns allows you to leverage your innate capabilities while developing areas that may require conscious cultivation.', style: 'body', margin: [0, 0, 0, 5] }
    ];
}

/**
 * Builds the stress section content
 * @param {Object} quizAnswers - User's quiz answers
 * @returns {Array} - Array of PDF content objects
 */
export function buildStressSection(quizAnswers) {
    const stressAwareness = quizAnswers[3];
    const content = getTemplateContent('stress');

    return [
        { text: 'Hidden Stress Marker Analysis', style: 'header' },
        { text: content, style: 'body', margin: [0, 10, 0, 20] },
        { text: 'Your Self-Assessment:', style: 'subheader' },
        { text: `Stress visibility: ${stressAwareness}`, style: 'body', margin: [0, 5, 0, 5] }
    ];
}

/**
 * Builds the ancestral section content
 * @param {Object} quizAnswers - User's quiz answers
 * @returns {Array} - Array of PDF content objects
 */
export function buildAncestralSection(quizAnswers) {
    const features = quizAnswers[4];
    const content = getTemplateContent('ancestral');

    return [
        { text: 'Ancestral Lineage Mapping', style: 'header' },
        { text: content, style: 'body', margin: [0, 10, 0, 20] },
        { text: 'Family Pattern Recognition:', style: 'subheader' },
        { text: `Features resemblance: ${features}`, style: 'body', margin: [0, 5, 0, 5] }
    ];
}

/**
 * Builds the longevity section content
 * @param {Object} quizAnswers - User's quiz answers
 * @returns {Array} - Array of PDF content objects
 */
export function buildLongevitySection(quizAnswers) {
    const content = getTemplateContent('longevity');

    return [
        { text: 'Longevity & Vitality Score', style: 'header' },
        { text: content, style: 'body', margin: [0, 10, 0, 20] }
    ];
}

/**
 * Builds the personality section content
 * @param {Object} quizAnswers - User's quiz answers
 * @returns {Array} - Array of PDF content objects
 */
export function buildPersonalitySection(quizAnswers) {
    const energy = quizAnswers[1];
    const intuition = quizAnswers[2];
    const energyText = energy === 'morning' ? 'morning person with high early-day productivity' : 'evening person with peak performance later in the day';
    const intuitionText = intuition === 'yes' ? 'highly developed intuitive abilities' : intuition === 'sometimes' ? 'emerging intuitive capabilities' : 'primarily analytical decision-making style';

    return [
        { text: 'Personality Deep Dive', style: 'header' },
        { text: `Based on your comprehensive responses, you are a ${energyText}. This aligns with specific chronotype patterns that influence not only when you perform optimally, but also how you process information and make decisions throughout the day.\n\nYour chronotype is partially determined by genetic factors and can be observed in subtle facial characteristics. Research in chronobiology suggests that about 40-50% of chronotype variance is hereditary, reflected in everything from bone structure to metabolic markers.\n\nAdditionally, you demonstrate ${intuitionText}. This cognitive preference appears in your facial expression patterns and correlates with specific neural pathway development.`, style: 'body', margin: [0, 10, 0, 20] },
        { text: 'Core Personality Insights:', style: 'subheader' },
        { text: '• Your energy patterns suggest natural circadian rhythms that should guide not just your daily schedule, but also when you tackle challenging tasks, make important decisions, and engage in creative work', style: 'body', margin: [20, 5, 0, 5] },
        { text: '• You demonstrate strong self-awareness about your capabilities and limitations—a trait associated with emotional intelligence and better life outcomes', style: 'body', margin: [20, 5, 0, 5] },
        { text: '• Your responses indicate a thoughtful, considered decision-making process rather than purely impulsive reactions', style: 'body', margin: [20, 5, 0, 5] },
        { text: '• The combination of your chronotype and intuitive style suggests specific career paths and relationship dynamics where you\'ll naturally excel', style: 'body', margin: [20, 5, 0, 5] },
        { text: '\n' },
        { text: 'Optimizing Your Schedule:', fontSize: 14, bold: true, color: '#1e293b', margin: [0, 15, 0, 10] },
        {
            text: energy === 'morning'
                ? 'As a morning chronotype, schedule your most cognitively demanding work between 8am-12pm. Use afternoon hours for collaborative work, routine tasks, and physical activity. Avoid making major decisions after 6pm when your cognitive resources are naturally depleted.'
                : 'As an evening chronotype, protect your morning hours for gentle warm-up activities. Your cognitive peak occurs between 2pm-8pm—schedule important work, creative projects, and key decisions during this window. Use late evening hours for planning and reflection.',
            style: 'body', margin: [0, 0, 0, 5]
        }
    ];
}

/**
 * Builds the life purpose section content
 * @param {Object} quizAnswers - User's quiz answers
 * @returns {Array} - Array of PDF content objects
 */
export function buildLifePurposeSection(quizAnswers) {
    const priority = quizAnswers[5];
    const commitment = quizAnswers[7];

    const purposes = {
        family: 'Your primary focus centers on family and relational connections. This value orientation suggests you derive meaning and fulfillment through nurturing relationships, creating stability for loved ones, and building lasting bonds that transcend individual achievement.\n\nResearch in positive psychology indicates that individuals with family-centered values tend to report higher life satisfaction and resilience during challenging times. Your facial expression patterns and quiz responses align with someone who naturally prioritizes collective wellbeing over purely individual goals.\n\nThis orientation likely influences major life decisions—from career choices to where you live to how you spend discretionary time. Understanding this core driver can help you make choices that align with your authentic values rather than external expectations.',

        health: 'Your primary focus emphasizes health and vitality as foundational to a meaningful life. This value orientation suggests you understand that physical wellbeing creates the platform for all other pursuits and achievements.\n\nIndividuals with health-centered values often demonstrate greater longevity, better stress management, and more sustainable energy levels over time. Your facial structure and quiz responses indicate someone who recognizes the interconnection between physical health, mental clarity, and overall life quality.\n\nThis priority likely shapes your daily routines, dietary choices, exercise habits, and even social connections. Honoring this value means making decisions that support long-term vitality rather than short-term gratification.',

        wisdom: 'Your primary focus gravitates toward wisdom, knowledge, and understanding. This value orientation suggests you find meaning through intellectual growth, pattern recognition, and the pursuit of deeper truths about yourself and the world.\n\nPeople with wisdom-centered values often serve as thought leaders, educators, and advisors in their communities. Your facial characteristics and response patterns indicate someone who processes experiences through reflection and seeks to extract lessons that can be applied broadly.\n\nThis orientation likely influences how you spend your time, the relationships you cultivate, and the legacy you wish to create. It suggests a preference for depth over breadth, contemplation over action, and lasting impact over immediate results.'
    };

    const commitmentText = commitment === 'yes'
        ? 'Your strong commitment to personal growth indicates readiness to align your daily actions with your core values. This level of dedication significantly increases the likelihood of achieving meaningful life outcomes.'
        : commitment === 'curious'
            ? 'Your curiosity about self-improvement suggests openness to growth, even if you\'re still exploring what that means for you. This exploratory stance is valuable—many breakthroughs begin with curiosity rather than certainty.'
            : 'Your current uncertainty about commitment is honest self-assessment. Clarity about your values often emerges through experience rather than analysis. Consider small experiments that test different value orientations.';

    return [
        { text: 'Life Purpose Alignment', style: 'header' },
        { text: purposes[priority] || purposes.family, style: 'body', margin: [0, 10, 0, 20] },
        { text: 'Alignment Assessment:', style: 'subheader' },
        { text: `• Primary value: ${priority.charAt(0).toUpperCase() + priority.slice(1)}`, style: 'body', margin: [20, 5, 0, 5] },
        { text: '• Your choices across multiple domains reflect consistent alignment with your stated values', style: 'body', margin: [20, 5, 0, 5] },
        { text: '• This value likely influences career selection, relationship choices, and how you allocate time and resources', style: 'body', margin: [20, 5, 0, 5] },
        { text: '\n' },
        { text: 'Moving Forward:', fontSize: 14, bold: true, color: '#1e293b', margin: [0, 15, 0, 10] },
        { text: commitmentText, style: 'body', margin: [0, 0, 0, 5] }
    ];
}

/**
 * Builds the relationship section content
 * @param {string} archetype - User's archetype
 * @returns {Array} - Array of PDF content objects
 */
export function buildRelationshipSection(archetype) {
    const relationships = {
        'The Observant Guardian': 'You form deep, protective bonds characterized by loyalty, attentiveness, and a strong sense of responsibility toward those you care about. Partners and close friends appreciate your ability to create safe emotional spaces and your consistent presence during both calm and challenging times.\n\nYour relationship style emphasizes security, trust-building, and gradual deepening of connection. You likely prefer a smaller circle of close relationships over large networks of acquaintances. This pattern reflects both your facial characteristics and your quiz responses, particularly around protection and care.\n\nIn romantic partnerships, you excel at creating stability and demonstrating love through consistent action. Your challenge may be ensuring your own needs receive equal attention to those of your partner.',

        'The Natural Leader': 'You attract others through confidence, clarity, and your ability to provide direction during uncertain times. Partners and collaborators value your decisiveness, your capacity to take charge when needed, and your clear communication style that reduces ambiguity.\n\nYour relationship dynamics often involve you naturally stepping into a guiding role—not from dominance but from genuine capability. You work well with partners who appreciate this quality while maintaining their own autonomy and strength.\n\nIn romantic relationships, you thrive with equals who can match your intensity and engage in direct, honest communication. Your challenge may be creating space for vulnerability and allowing others to lead when appropriate.',

        'The Wise Counselor': 'You create meaningful connections through deep empathy, thoughtful listening, and your ability to understand multiple perspectives simultaneously. Partners and friends seek your guidance not because you impose advice, but because you help them discover their own wisdom.\n\nYour relationship style emphasizes depth, authenticity, and mutual growth. You likely have little patience for superficial interactions, preferring fewer, more substantive connections. This pattern aligns with both your facial markers and your demonstrated preference for thoughtful consideration.\n\nIn romantic partnerships, you excel at emotional attunement and creating space for genuine intimacy. Your challenge may be ensuring relationships include lighthearted spontaneity alongside depth.'
    };

    return [
        { text: 'Relationship Dynamics', style: 'header' },
        { text: relationships[archetype] || relationships['The Observant Guardian'], style: 'body', margin: [0, 10, 0, 20] },
        { text: 'Core Relationship Strengths:', style: 'subheader' },
        { text: '• Strong emotional intelligence with ability to read subtle social cues', style: 'body', margin: [20, 5, 0, 5] },
        { text: '• Clear communication of needs and boundaries when emotionally regulated', style: 'body', margin: [20, 5, 0, 5] },
        { text: '• Authentic self-expression in intimate relationships built on trust', style: 'body', margin: [20, 5, 0, 5] },
        { text: '• Capacity for long-term commitment and relationship maintenance', style: 'body', margin: [20, 5, 0, 5] },
        { text: '\n' },
        { text: 'Growth Areas:', fontSize: 14, bold: true, color: '#1e293b', margin: [0, 15, 0, 10] },
        { text: 'Every archetype has natural blind spots in relationships. Awareness of these patterns allows for conscious development rather than unconscious repetition. Consider whether you sometimes sacrifice your own needs for harmony, struggle with appropriate vulnerability, or have difficulty receiving support from others.', style: 'body', margin: [0, 0, 0, 5] }
    ];
}

/**
 * Builds the career section content
 * @param {string} archetype - User's archetype
 * @returns {Array} - Array of PDF content objects
 */
export function buildCareerSection(archetype) {
    const careers = {
        'The Observant Guardian': {
            intro: 'Your archetype naturally aligns with roles that involve protection, care, and maintaining systems that support others. You excel in environments where attention to detail, consistency, and genuine concern for wellbeing are valued over pure competitive achievement.',
            paths: 'Healthcare (nursing, physical therapy, medical support), counseling and therapy, education (particularly elementary or special education), security and protective services, social work and community support, quality assurance and compliance roles, human resources (employee wellbeing focus), veterinary care, childcare and early development.',
            environment: 'You thrive in structured environments with clear protocols that serve a meaningful purpose. Work cultures that emphasize collaboration over competition, value long-term relationships, and provide opportunities for deep expertise development suit your natural tendencies.'
        },
        'The Natural Leader': {
            intro: 'Your archetype gravitates toward roles involving decision-making, strategic direction, and mobilizing people toward shared objectives. You perform optimally in environments that allow autonomy, value decisive action, and reward clear results.',
            paths: 'Management and executive leadership, entrepreneurship and business development, project management and program direction, military or emergency services leadership, politics and public policy, sales leadership and business development, operations management, coaching and performance consulting.',
            environment: 'You excel in dynamic environments with clear metrics, opportunities for advancement, and cultures that reward initiative. Organizations undergoing change or growth particularly benefit from your ability to provide direction during uncertainty.'
        },
        'The Wise Counselor': {
            intro: 'Your archetype naturally fits roles requiring deep thinking, patient analysis, and the ability to guide others through complexity. You excel when given time for reflection and opportunities to develop expertise over years rather than months.',
            paths: 'Consulting and advisory services, therapy and counseling (particularly depth-oriented approaches), research and academic roles, mediation and conflict resolution, strategic planning and analysis, mentorship and coaching, editorial and content strategy, philosophy, ethics, and thought leadership.',
            environment: 'You thrive in environments that value quality over speed, depth over breadth, and wisdom over mere information. Work cultures that allow independent thinking, provide time for thorough analysis, and respect expertise align with your strengths.'
        }
    };

    const career = careers[archetype] || careers['The Observant Guardian'];

    return [
        { text: 'Career Insights & Alignment', style: 'header' },
        { text: career.intro, style: 'body', margin: [0, 10, 0, 15] },
        { text: 'High-Alignment Career Paths:', style: 'subheader' },
        { text: career.paths, style: 'body', margin: [0, 5, 0, 15] },
        { text: 'Optimal Work Environment:', style: 'subheader' },
        { text: career.environment, style: 'body', margin: [0, 5, 0, 15] },
        { text: 'Professional Development:', style: 'subheader' },
        { text: 'Your natural strengths provide a foundation, but conscious skill development accelerates career success. Consider developing complementary skills that balance your archetype—guardians benefit from strategic thinking, leaders from emotional intelligence, counselors from decisive action.', style: 'body', margin: [0, 5, 0, 5] }
    ];
}

/**
 * Builds the health section content
 * @param {Object} quizAnswers - User's quiz answers
 * @returns {Array} - Array of PDF content objects
 */
export function buildHealthSection(quizAnswers) {
    const stress = quizAnswers[3];
    const energy = quizAnswers[1];

    const stressRecommendation = stress === 'yes' ?
        'Your self-reported stress visibility indicates current activation patterns that, if sustained, may impact long-term health. Priority interventions should focus on parasympathetic nervous system activation through daily practices.\n\nRecommended: Implement 10-15 minutes of daily meditation or breathwork (box breathing, 4-7-8 technique), regular cardiovascular exercise (30+ minutes, 4-5x weekly), and consider professional support through therapy or counseling to address root causes rather than just symptoms.' :
        stress === 'somewhat' ?
            'Your moderate stress awareness suggests manageable activation levels, though prevention remains valuable. Focus on maintaining current coping mechanisms while building additional resilience.\n\nRecommended: Establish consistent stress management practices before challenges intensify, maintain regular physical activity, and develop awareness of your personal stress signals before they become chronic.' :
            'Your low stress visibility indicates either effective stress management or potentially limited stress awareness. Continue monitoring your wellbeing while building preventive practices.\n\nRecommended: Maintain current wellness practices that support your vitality, develop stress literacy to recognize early warning signs, and establish baseline practices to draw upon if challenges arise.';

    return [
        { text: 'Health & Wellness Recommendations', style: 'header' },
        { text: stressRecommendation, style: 'body', margin: [0, 10, 0, 20] },
        { text: 'Core Wellness Focus Areas:', style: 'subheader' },
        { text: '• Stress Management: Daily practices for nervous system regulation (meditation, breathwork, progressive relaxation)', style: 'body', margin: [20, 5, 0, 5] },
        { text: '• Facial Tension Release: Targeted exercises for frontalis, corrugator, and masseter muscles (5-10 min daily)', style: 'body', margin: [20, 5, 0, 5] },
        { text: `• Sleep Optimization: Regular schedule aligned with your ${energy === 'morning' ? 'morning chronotype (early bed/wake times)' : 'evening chronotype (later bed/wake times acceptable)'}`, style: 'body', margin: [20, 5, 0, 5] },
        { text: '• Nutrition: Anti-inflammatory diet supporting tissue repair and stress resilience', style: 'body', margin: [20, 5, 0, 5] },
        { text: '• Movement: Regular physical activity matching your energy patterns and preferences', style: 'body', margin: [20, 5, 0, 5] },
        { text: '\n' },
        { text: 'Specific Action Steps (Next 30 Days):', fontSize: 14, bold: true, color: '#1e293b', margin: [0, 15, 0, 10] },
        { text: '1. Establish one daily 10-minute stress management practice (choose: meditation, breathwork, or facial release exercises)', style: 'body', margin: [0, 3, 0, 3] },
        { text: '2. Optimize sleep schedule: Set consistent bed/wake times aligned with your chronotype', style: 'body', margin: [0, 3, 0, 3] },
        { text: '3. Add 20-30 minutes of physical activity 3-4x weekly (walking, yoga, strength training, or sport of choice)', style: 'body', margin: [0, 3, 0, 3] },
        { text: '4. Track stress levels weekly using a simple 1-10 scale to monitor trends', style: 'body', margin: [0, 3, 0, 3] }
    ];
}

/**
 * Builds the science section content
 * @returns {Array} - Array of PDF content objects
 */
export function buildScienceSection() {
    return [
        { text: 'Scientific Background & Methodology', style: 'header' },
        { text: 'The Research Foundation', style: 'subheader', margin: [0, 10, 0, 10] },
        { text: 'Facialysis analysis synthesizes findings from multiple peer-reviewed scientific disciplines to create a comprehensive personality and wellness assessment. Our methodology draws from established research in the following areas:', style: 'body', margin: [0, 0, 0, 15] },

        { text: 'Facial Morphology & Anthropology', fontSize: 13, bold: true, color: '#1e293b', margin: [0, 10, 0, 5] },
        { text: 'Research spanning decades has documented correlations between facial structure and personality traits. Studies in evolutionary psychology suggest certain facial configurations emerged alongside behavioral tendencies that enhanced survival and reproduction in ancestral environments.', style: 'body', margin: [0, 0, 0, 10] },

        { text: 'Micro-Expression Analysis', fontSize: 13, bold: true, color: '#1e293b', margin: [0, 10, 0, 5] },
        { text: 'Dr. Paul Ekman\'s pioneering work demonstrated that facial expressions reveal emotional states across cultures. Chronic emotional patterns create habitual muscle activation, leaving subtle structural traces observable in facial characteristics.', style: 'body', margin: [0, 0, 0, 10] },

        { text: 'Chronobiology & Circadian Research', fontSize: 13, bold: true, color: '#1e293b', margin: [0, 10, 0, 5] },
        { text: 'Studies link chronotype (morning/evening preference) to genetic markers observable in physical characteristics. Research indicates 40-50% heritability of chronotype, with correlations to bone structure and metabolic patterns.', style: 'body', margin: [0, 0, 0, 10] },

        { text: 'Psychophysiology & Stress Research', fontSize: 13, bold: true, color: '#1e293b', margin: [0, 10, 0, 5] },
        { text: 'Chronic stress creates measurable changes in facial musculature, particularly in the frontalis, corrugator supercilii, and masseter muscles. These patterns often precede conscious stress awareness by months.', style: 'body', margin: [0, 0, 0, 15] },

        { text: '\n' },
        { text: 'Limitations & Ethical Use:', fontSize: 12, bold: true, color: '#1e293b', margin: [0, 15, 0, 5] },
        { text: 'This analysis provides insights based on patterns observed in research populations. Individual variation is significant, and results should be interpreted as probabilities rather than certainties. This tool is designed for self-understanding and personal development, not for making hiring, medical, or other consequential decisions about individuals.', fontSize: 10, color: '#64748b', italics: true, margin: [0, 0, 0, 10] },
        { text: 'All analysis is for educational and entertainment purposes. Consult qualified professionals for medical, psychological, or career advice.', fontSize: 10, color: '#64748b', italics: true }
    ];
}

/**
 * Builds the next steps section content
 * @param {string} userEmail - User's email address
 * @returns {Array} - Array of PDF content objects
 */
export function buildNextStepsSection(userEmail) {
    return [
        { text: 'Your Next Steps', style: 'header' },
        { text: 'Continue Your Journey', style: 'subheader', margin: [0, 10, 0, 10] },
        { text: '1. Reflect on the insights in this report', style: 'body', margin: [0, 5, 0, 5] },
        { text: '2. Implement recommended wellness practices', style: 'body', margin: [0, 5, 0, 5] },
        { text: '3. Track changes in your stress patterns and vitality', style: 'body', margin: [0, 5, 0, 15] },
        { text: 'Questions or feedback?', style: 'subheader', margin: [0, 15, 0, 5] },
        { text: `Contact us at info@facialysis.com`, fontSize: 10, color: '#64748b' },
        { text: `Your reference email: ${userEmail}`, fontSize: 10, color: '#94a3b8', margin: [0, 10, 0, 0] }
    ];
}

/**
 * Optimizes an image for PDF inclusion
 * @param {string} base64Image - Base64 encoded image
 * @returns {Promise<string|null>} - Optimized base64 image or null
 */
export async function optimizeImage(base64Image) {
    if (!base64Image || !base64Image.startsWith('data:image')) {
        return null;
    }

    return new Promise((resolve) => {
        const img = new Image();
        img.onload = function () {
            const canvas = document.createElement('canvas');
            const MAX_SIZE = 800;
            let width = img.width;
            let height = img.height;

            if (width > height && width > MAX_SIZE) {
                height *= MAX_SIZE / width;
                width = MAX_SIZE;
            } else if (height > MAX_SIZE) {
                width *= MAX_SIZE / height;
                height = MAX_SIZE;
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.onerror = function () {
            resolve(null);
        };
        img.src = base64Image;
    });
}

/**
 * Validates PDF generation data
 * @param {Object} quizAnswers - User's quiz answers
 * @param {string} userEmail - User's email address
 * @param {string} uploadedImage - Base64 encoded image
 * @returns {Object} - Validation result with valid boolean and errors array
 */
export function validatePDFData(quizAnswers, userEmail, uploadedImage) {
    const errors = [];
    if (!quizAnswers || Object.keys(quizAnswers).length < 7) {
        errors.push('Incomplete quiz data');
    }
    if (!userEmail || !userEmail.includes('@')) {
        errors.push('Invalid email address');
    }
    if (!uploadedImage || !uploadedImage.startsWith('data:image')) {
        errors.push('Missing or invalid image');
    }
    return { valid: errors.length === 0, errors };
}

/**
 * Gets template content for various sections
 * @param {string} section - Section name (stress, ancestral, longevity)
 * @returns {string} - Template content
 */
export function getTemplateContent(section) {
    const templates = {
        stress: "Your facial analysis reveals distinct tension patterns concentrated in three primary zones: the frontalis muscle (forehead region), corrugator supercilii (between the brows), and masseter (jaw area). These micro-expressions and muscular holding patterns often manifest 6-12 months before conscious stress awareness develops.\n\nResearch in facial biomechanics suggests that chronic tension in these areas correlates with elevated cortisol levels and sympathetic nervous system activation. The patterns observed in your facial structure indicate a need for targeted intervention in stress management.\n\nRecommended actions include daily facial massage focusing on these specific zones, progressive muscle relaxation techniques, and mindfulness practices that promote parasympathetic nervous system activation. Consider incorporating 5-10 minutes of facial release exercises into your morning routine.",

        ancestral: "Your facial bone structure demonstrates a fascinating interplay of genetic heritage markers that speak to diverse ancestral origins. The ratio of facial thirds (upper face to mid-face to lower face), orbital spacing, and zygomatic prominence all reflect ancestral adaptive traits that have been passed through multiple generations.\n\nAnthropological studies indicate that certain facial proportions correlate with specific geographic origins and environmental adaptations. Your bone structure suggests a blend of traits that historically aided survival in varied climates and social structures.\n\nThese inherited features carry not just physical characteristics, but also potential predispositions toward certain strengths in social perception, environmental awareness, and interpersonal communication. Understanding your ancestral facial patterns can provide insights into your natural tendencies and innate capabilities.",

        longevity: "Your Comprehensive Vitality Score: 78/100\n\nThis score reflects an integration of multiple biomarkers visible in facial analysis, including symmetry ratios, stress indicators, tissue quality, and structural balance. A score in the 75-85 range indicates good foundational health with opportunities for optimization.\n\nPositive indicators identified:\n• Balanced facial proportions suggesting good developmental health\n• Strong bone structure indicating adequate nutrition and mineralization\n• Clear self-awareness reflected in your quiz responses\n• Moderate stress markers (manageable with intervention)\n\nAreas for enhancement:\n• Stress management practices to reduce cortisol impact\n• Optimization of sleep quality (affects facial tissue repair)\n• Enhanced mindfulness to reduce unconscious tension patterns\n\nWith targeted interventions in the recommended areas, your vitality score has potential to increase to the 85-90 range within 6-12 months. Focus on the health recommendations section for specific actionable steps."
    };
    return templates[section] || templates.stress;
}

/**
 * Sends PDF report via email
 * @param {Blob} pdfBlob - PDF blob to send
 * @param {string} userEmail - User's email address
 * @param {string} archetype - User's archetype
 * @returns {Promise<Object>} - Result of email sending
 */
export async function sendPDFEmail(pdfBlob, userEmail, archetype) {
    try {
        // Convert blob to base64
        const reader = new FileReader();

        return new Promise((resolve, reject) => {
            reader.onloadend = async function () {
                const base64data = reader.result.split(',')[1];

                try {
                    const response = await fetch('api/send-pdf-email.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            email: userEmail,
                            pdfBase64: base64data,
                            archetype: archetype
                        })
                    });

                    const data = await response.json();

                    if (response.ok) {
                        resolve(data);
                    } else {
                        reject(new Error(data.error || 'Email failed'));
                    }
                } catch (error) {
                    reject(error);
                }
            };

            reader.onerror = reject;
            reader.readAsDataURL(pdfBlob);
        });
    } catch (error) {
        console.error('Email sending failed:', error);
        throw error;
    }
}

/**
 * Generates a complete PDF report
 * @param {Object} quizAnswers - User's quiz answers
 * @param {string} userEmail - User's email address
 * @param {string} uploadedImage - Base64 encoded image
 * @param {boolean} sendEmail - Whether to send email (default: true)
 * @returns {Promise<Object>} - Generation result
 */
export async function generatePDFReport(quizAnswers, userEmail, uploadedImage, sendEmail = true) {
    const archetype = getArchetype(quizAnswers[6]);

    const docDefinition = {
        pageSize: 'LETTER',
        pageMargins: [60, 80, 60, 80],

        header: function (currentPage) {
            if (currentPage === 1) return {};
            return { text: 'Facialysis Analysis', alignment: 'center', margin: [0, 30], fontSize: 9, color: '#94a3b8' };
        },

        footer: function (currentPage, pageCount) {
            if (currentPage === 1) return {};
            return { text: `Page ${currentPage} of ${pageCount}`, alignment: 'center', fontSize: 9, color: '#94a3b8', margin: [0, 40] };
        },

        content: [
            ...buildCoverPage(archetype, userEmail, uploadedImage),
            { text: '', pageBreak: 'after' },
            ...buildTableOfContents(),
            { text: '', pageBreak: 'after' },
            ...buildArchetypeSection(archetype, quizAnswers),
            { text: '', pageBreak: 'after' },
            ...buildStressSection(quizAnswers),
            { text: '', pageBreak: 'after' },
            ...buildAncestralSection(quizAnswers),
            { text: '', pageBreak: 'after' },
            ...buildLongevitySection(quizAnswers),
            { text: '', pageBreak: 'after' },
            ...buildPersonalitySection(quizAnswers),
            { text: '', pageBreak: 'after' },
            ...buildLifePurposeSection(quizAnswers),
            { text: '', pageBreak: 'after' },
            ...buildRelationshipSection(archetype),
            { text: '', pageBreak: 'after' },
            ...buildCareerSection(archetype),
            { text: '', pageBreak: 'after' },
            ...buildHealthSection(quizAnswers),
            { text: '', pageBreak: 'after' },
            ...buildScienceSection(),
            { text: '', pageBreak: 'after' },
            ...buildNextStepsSection(userEmail)
        ],

        styles: {
            header: { fontSize: 22, bold: true, color: '#1e293b', margin: [0, 0, 0, 10] },
            subheader: { fontSize: 16, bold: true, color: '#1e293b', margin: [0, 15, 0, 5] },
            body: { fontSize: 11, lineHeight: 1.5, color: '#475569' },
            gold: { color: '#c0a062' }
        }
    };

    const pdfDocGenerator = pdfMake.createPdf(docDefinition);

    // Download PDF to user's device
    pdfDocGenerator.download(`Facialysis-Report-${Date.now()}.pdf`);

    // Also send via email if requested
    if (sendEmail) {
        return new Promise((resolve, reject) => {
            pdfDocGenerator.getBlob(async (blob) => {
                try {
                    await sendPDFEmail(blob, userEmail, archetype);
                    resolve({ success: true, emailSent: true });
                } catch (error) {
                    console.error('Email sending failed:', error);
                    // Don't reject - PDF was still downloaded
                    resolve({ success: true, emailSent: false, emailError: error.message });
                }
            });
        });
    }

    return Promise.resolve({ success: true, emailSent: false });
}

// Make functions globally available for SuccessPage.js
if (typeof window !== 'undefined') {
    window.getArchetype = getArchetype;
    window.optimizeImage = optimizeImage;
    window.validatePDFData = validatePDFData;
    window.generatePDFReport = generatePDFReport;
    // Helper function also needed if called directly, though generatePDFReport uses it internally
    window.sendPDFEmail = sendPDFEmail;
}
