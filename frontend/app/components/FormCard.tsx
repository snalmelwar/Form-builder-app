import Link from 'next/link';
import { FormData } from '../types/forms';

export default function FormCard({ form, basePath = '/forms' }: { form: FormData; basePath?: string }) {
  return (
    <div className="border p-2">
      <h2 className="font-medium">
        <Link href = {`${basePath}/${form._id}`}>
        {form.title}
        </Link>
      </h2>
      <p>{form.description}</p>
    </div>
  );
}
