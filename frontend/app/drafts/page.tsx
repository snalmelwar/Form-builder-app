import { fetchForms } from '../lib/api';
import FormCard from '../components/FormCard';
import { FormData } from '../types/forms';
import { getDrafts } from '@/app/lib/api';
import Link from 'next/link';

export default async function DraftsPage() {
  const forms: FormData[] = await getDrafts();
  
  if (!forms || forms.length === 0) {
    return (
      <main className="p-4">
        <h1 className="text-xl font-bold mb-4">Saved Drafts</h1>
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">No Saved Drafts</h2>
          <p className="text-gray-500 mb-8">You haven't saved any draft forms yet.</p>
          <div className="space-x-4">
            <Link 
              href="/" 
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium inline-block"
            >
              Home
            </Link>
            <br></br>
            <Link 
              href="/forms/create"
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium inline-block"
            >
              Create New Form
            </Link>
            <br></br>
            <Link 
              href="/forms"
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium inline-block"
            >
              Show Published Forms
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="p-4">
      <div className="flex justify-between items-center mb-2">
        <Link href="/" className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
          ← Home
        </Link>
      </div>
      <h1 className="text-xl font-bold mb-4">Saved Drafts</h1>
      <div className="space-y-4">
        {forms.map((form, index) => (
          <FormCard key={form._id || `form-${index}`} form={form} basePath="/drafts" />
        ))}
      </div>
    </main>
  );
}