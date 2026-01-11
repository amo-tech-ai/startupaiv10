import React from 'react';

export const CRM: React.FC = () => {
  const contacts = [
    { id: 1, name: "Sarah Chen", firm: "Sequoia", status: "Outreach", lastContact: "2 days ago" },
    { id: 2, name: "Mike Ross", firm: "Benchmark", status: "Meeting Scheduled", lastContact: "Yesterday" },
    { id: 3, name: "Jessica Pearson", firm: "Angel", status: "Committed", lastContact: "Today" },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-serif font-medium text-stone-900">Investor CRM</h1>
        <button className="bg-stone-900 text-white px-4 py-2 text-sm font-medium hover:bg-stone-800">Add Contact</button>
      </div>

      <div className="bg-white border border-stone-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-medium">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Firm</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Last Activity</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {contacts.map((contact) => (
              <tr key={contact.id} className="hover:bg-stone-50 transition-colors">
                <td className="px-6 py-4 font-medium text-stone-900">{contact.name}</td>
                <td className="px-6 py-4 text-stone-600">{contact.firm}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    contact.status === 'Committed' ? 'bg-green-100 text-green-800' :
                    contact.status === 'Meeting Scheduled' ? 'bg-blue-100 text-blue-800' :
                    'bg-stone-100 text-stone-800'
                  }`}>
                    {contact.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-stone-500">{contact.lastContact}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-stone-400 hover:text-stone-900 font-medium">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};