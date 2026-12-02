export function subjectsForGrade(grade: number): string[] {
 const languages = ['English', 'isiXhosa', 'Afrikaans', 'Other language'];
 if (grade <= 3) return [...languages, 'Mathematics', 'Life Skills', 'Other'];
 if (grade <= 6) return [...languages, 'Mathematics', 'Natural Sciences and Technology', 'Social Sciences', 'Life Skills', 'Other'];
 if (grade <= 9) return [...languages, 'Mathematics', 'Natural Sciences', 'Social Sciences', 'Technology', 'Economic and Management Sciences', 'Life Orientation', 'Creative Arts', 'Other'];
 return [...languages, 'Mathematics', 'Mathematical Literacy', 'Physical Sciences', 'Life Sciences', 'History', 'Geography', 'Accounting', 'Business Studies', 'Economics', 'Life Orientation', 'Information Technology', 'Computer Applications Technology', 'Other'];
}
