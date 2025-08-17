import { getFormsByID } from '@/app/lib/api';
import FormDisplay from '@/app/components/FormDisplay';
import { FormData } from '@/app/types/forms';

export default async function DisplayDrafts({
    params,
}: {
  params: { id: string };
}) {
    const id = (await params).id;
    const formData: FormData = await getFormsByID(id);
    return (
        <main className="p-4">
          <h1 className="text-xl font-bold mb-4">New Form</h1>
          <div className="space-y-4">
            <FormDisplay form={formData} isDraft={true} />
          </div>
        </main>
    )
}