import { fetchForms } from '@/app/lib/api';
import FormCard from '../components/FormCard';
import { FormData } from '@/app/types/forms';
import Link from 'next/link';

export default async function FormsPage() {
  const forms: FormData[] = await fetchForms();

  if (!forms || forms.length === 0) {
    return (
      <main className="p-4">
        <h1 className="text-xl font-bold mb-4">Published Forms</h1>
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">No Published Forms</h2>
          <p className="text-gray-500 mb-8">You haven't published any forms yet.</p>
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
              href="/forms/create"
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium inline-block"
            >
              Show Saved Drafts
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
      <h1 className="text-xl font-bold mb-4">All Forms</h1>
      <div className="space-y-4">
        {forms.map((form, index) => (
          <FormCard key={form._id || `form-${index}`} form={form} />
        ))}
      </div>
    </main>
  );
}