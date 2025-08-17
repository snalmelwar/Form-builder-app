'use client';

import { useState, useEffect } from 'react';
import { FormData, FormResponse, Answer, Question } from '../../types/forms';
import { useRouter } from 'next/navigation';
import LineChart from '@/app/components/charts/LineChart';
import BarChart from '@/app/components/charts/BarChart';
import PieChart from '@/app/components/charts/PieChart';
import Link from 'next/link';

interface DashboardStats {
  totalSubmissions: number;
  questionSkipRates: { questionOrder: number; questionText: string; skipRate: number; responseRate: number }[];
  ratingStats: { [questionOrder: number]: { [rating: string]: number } };
  multipleChoiceStats: { [questionOrder: number]: { [option: string]: number } };
  checkboxStats: { [questionOrder: number]: { [option: string]: number } };
}

export default function FormDashboard({ params }: { params: Promise<{ id: string }> }) {
    const [form, setForm] = useState<FormData | null>(null);
    const [responses, setResponses] = useState<FormResponse[]>([]);
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [formId, setFormId] = useState<string | null>(null);
    const router = useRouter();
    

    useEffect(() => {
        const initializeDashboard = async () => {
            try {
                const FormId = (await params).id;
                const formResponse = await fetch(`http://localhost:8080/forms/${FormId}`);
                const formData = await formResponse.json();
                setForm(formData);
                const responsesResponse = await fetch(`http://localhost:8080/forms/${FormId}/responses`);
                const responsesData = await responsesResponse.json();
                setResponses(responsesData);
                calculateStats(formData, responsesData || []);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        initializeDashboard();
    }, [params]);

    const getResponseStats = (responses: FormResponse[]) => {
        return responses.length;
    };

    const getQuestionStats = (formData: FormData, responsesData: FormResponse[]) => {
        const totalSubmissions = responsesData.length;
        const questionSkipRates = formData.questions.map((question, index) => {
        const answeredCount = responsesData.filter(response => {
        const answer = response.answers.find(a => a.questionOrder === question.order);

        if (!answer || !answer.response || answer.response.length === 0) {
            return false;
        }
        return answer.response[0].trim() !== '';
        }).length;
      
        const skipRate = totalSubmissions > 0 ? ((totalSubmissions - answeredCount) / totalSubmissions) * 100 : 0;
        const responseRate = 100 - skipRate;
      
        return {
            questionOrder: question.order,
            questionText: question.questionText,
            skipRate: Math.round(skipRate * 100) / 100,
            responseRate: Math.round(responseRate * 100) / 100
        };
        });
        return questionSkipRates;
    };

    const getRatingData = (formData: FormData, responsesData: FormResponse[]) => {
        const ratingStats: { [questionOrder: number]: { [rating: string]: number } } = {};
    
        formData.questions.filter(q => q.type === 'rating').forEach(question => {
            ratingStats[question.order] = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 };
      
        responsesData.forEach(response => {
            const answer = response.answers.find(a => a.questionOrder === question.order);
            if (answer && answer.response.length > 0) {
                const rating = answer.response[0];
                if (ratingStats[question.order][rating] !== undefined) {
                    ratingStats[question.order][rating]++;
                }
            }
        });
        });
    
        return ratingStats;
    };

    const getMultipleChoiceData = (formData: FormData, responsesData: FormResponse[]) => {
        const multipleChoiceStats: { [questionOrder: number]: { [option: string]: number } } = {};
    
        formData.questions.filter(q => q.type === 'multiple_choice').forEach(question => {
            multipleChoiceStats[question.order] = {};
            question.options.forEach(option => {
                multipleChoiceStats[question.order][option] = 0;
            });
      
            responsesData.forEach(response => {
                const answer = response.answers.find(a => a.questionOrder === question.order);
                if (answer && answer.response.length > 0) {
                    const selectedOption = answer.response[0];
                    if (multipleChoiceStats[question.order][selectedOption] !== undefined) {
                    multipleChoiceStats[question.order][selectedOption]++;
                    }
                }
            });
        });
    
        return multipleChoiceStats;
    };

    const getCheckboxData = (formData: FormData, responsesData: FormResponse[]) => {
        const checkboxStats: { [questionOrder: number]: { [option: string]: number } } = {};
    
        formData.questions.filter(q => q.type === 'checkbox').forEach(question => {
            checkboxStats[question.order] = {};
            question.options.forEach(option => {
                checkboxStats[question.order][option] = 0;
            });
      
            responsesData.forEach(response => {
                const answer = response.answers.find(a => a.questionOrder === question.order);
                if (answer && answer.response.length > 0) {
                    answer.response.forEach(selectedOption => {
                        if (checkboxStats[question.order][selectedOption] !== undefined) {
                            checkboxStats[question.order][selectedOption]++;
                        }
                    });
                }
            });
        });
        return checkboxStats;
    };

    const calculateStats = (formData: FormData, responsesData: FormResponse[]) => {
        const totalSubmissions = getResponseStats(responsesData);
        const questionSkipRates = getQuestionStats(formData, responsesData);
        const ratingStats = getRatingData(formData, responsesData);
        const multipleChoiceStats = getMultipleChoiceData(formData, responsesData);
        const checkboxStats = getCheckboxData(formData, responsesData);

        setStats({
            totalSubmissions,
            questionSkipRates,
            ratingStats,
            multipleChoiceStats,
            checkboxStats
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center mb-2">
              <Link href="/" className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
                ← Home
              </Link>
            </div>
            <div className="bg-white shadow-lg rounded-lg border border-gray-200 mb-8">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-t-lg">
                <h1 className="text-3xl font-bold mb-2">Form Analytics Dashboard</h1>
                <p className="text-blue-100 text-lg">{form?.title}</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h3 className="text-lg font-semibold text-blue-800">Total Submissions</h3>
                    <p className="text-3xl font-bold text-blue-600">{stats?.totalSubmissions || 0}</p>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <h3 className="text-lg font-semibold text-yellow-800">Avg Response Rate</h3>
                    <p className="text-3xl font-bold text-yellow-600">
                      {stats?.questionSkipRates.length ? 
                        Math.round(stats.questionSkipRates.reduce((acc, q) => acc + q.responseRate, 0) / stats.questionSkipRates.length) 
                        : 0}%
                    </p>
                  </div>
                  
                </div>
              </div>
            </div>
    
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {stats && stats.questionSkipRates.length > 0 && (
                <BarChart
                  data={stats.questionSkipRates.map(q => ({
                    label: `Q${q.questionOrder}`,
                    value: q.responseRate,
                    color: 'bg-green-500'
                  }))}
                  title="Question Response Rates (%)"
                  isHorizontal={false}
                />
              )}

              {stats && Object.keys(stats.ratingStats).map(questionOrder => {
                const ratingData = stats.ratingStats[parseInt(questionOrder)];
                const question = form?.questions.find(q => q.order === parseInt(questionOrder));
                return (
                  <div key={questionOrder}>
                    <h4 className="text-sm font-medium text-gray-600 mb-2">Question Type: Rating (1-5 stars)</h4>
                    <BarChart
                      data={Object.entries(ratingData).map(([rating, count]) => ({
                        label: `${rating} Star`,
                        value: count,
                        color: `bg-yellow-${Math.min(parseInt(rating) * 100 + 300, 500)}`
                      }))}
                      title={question?.questionText || 'Rating Question'}
                      isHorizontal={false}
                    />
                  </div>
                );
              })}

              {stats && Object.keys(stats.multipleChoiceStats).map(questionOrder => {
                const choiceData = stats.multipleChoiceStats[parseInt(questionOrder)];
                const question = form?.questions.find(q => q.order === parseInt(questionOrder));
                return (
                  <div key={questionOrder}>
                    <h4 className="text-sm font-medium text-gray-600 mb-2">Question Type: Multiple Choice</h4>
                    <PieChart
                      data={Object.entries(choiceData).map(([option, count]) => ({
                        label: option,
                        value: count
                      }))}
                      title={question?.questionText || 'Multiple Choice Question'}
                    />
                  </div>
                );
              })}

              {stats && Object.keys(stats.checkboxStats).map(questionOrder => {
                const checkboxData = stats.checkboxStats[parseInt(questionOrder)];
                const question = form?.questions.find(q => q.order === parseInt(questionOrder));
                return (
                  <div key={questionOrder}>
                    <h4 className="text-sm font-medium text-gray-600 mb-2">Question Type: Checkbox (Multi-select)</h4>
                    <BarChart
                      data={Object.entries(checkboxData).map(([option, count]) => ({
                        label: option.substring(0, 15) + (option.length > 15 ? '...' : ''),
                        value: count,
                        color: 'bg-indigo-500'
                      }))}
                      title={question?.questionText || 'Checkbox Question'}
                      isHorizontal={true}
                    />
                  </div>
                );
              })}
            </div>

            {stats && stats.questionSkipRates.length > 0 && (
              <div className="mt-8 bg-white p-6 rounded-lg shadow border border-gray-200">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">Detailed Question Analysis</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Question</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Response Rate</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Skip Rate</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.questionSkipRates.map((question, index) => {
                        const questionData = form?.questions.find(q => q.order === question.questionOrder);
                        return (
                          <tr key={index} className="border-b border-gray-100">
                            <td className="px-4 py-3 text-sm text-gray-900 max-w-xs truncate">
                              Q{question.questionOrder}: {question.questionText}
                            </td>
                            <td className="px-4 py-3 text-sm">
                              <span className={`px-2 py-1 rounded text-xs font-medium ${
                                question.responseRate >= 80 ? 'bg-green-100 text-green-800' :
                                question.responseRate >= 60 ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {question.responseRate}%
                              </span>
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600">{question.skipRate}%</td>
                            <td className="px-4 py-3 text-sm">
                              <span className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-700">
                                {questionData?.type || 'unknown'}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      );

}