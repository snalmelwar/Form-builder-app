export interface Question {
  order: number;
  type: string;
  questionText: string;
  options: string[];
}

export interface FormData{
    _id: string;
    title: string;
    description: string;
    questions: Question[];
    createdBy: string;
    createdTime: Date;
    isDraft: boolean;
}

export interface Answer {
    questionOrder: number;
    questionType: string;
    response: string[];
}

export interface FormResponse {
    _id?: string;
    formID: string;
    answers: Answer[];
    submittedTime: Date;
}