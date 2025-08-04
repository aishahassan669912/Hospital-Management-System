import React, { useEffect, useState } from 'react';

const ContactList = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:5000/api/messages') // Flask backend
      .then(res => res.json())
      .then(data => {
        setMessages(data);
        localStorage.setItem('messages', JSON.stringify(data));
      })
      .catch(() => {
        const stored = localStorage.getItem('messages');
        if (stored) {
          setMessages(JSON.parse(stored));
        }
      });
  }, []);

  const handleDelete = (index) => {
    const messageToDelete = messages[index];

    if (!messageToDelete || !messageToDelete.id) {
      const updated = messages.filter((_, i) => i !== index);
      setMessages(updated);
      localStorage.setItem('messages', JSON.stringify(updated));
      return;
    }

    fetch(`http://127.0.0.1:5000/api/messages/${messageToDelete.id}`, {
      method: 'DELETE',
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to delete on backend');
        }
        const updated = messages.filter((_, i) => i !== index);
        setMessages(updated);
        localStorage.setItem('messages', JSON.stringify(updated));
      })
      .catch(() => {
        const updated = messages.filter((_, i) => i !== index);
        setMessages(updated);
        localStorage.setItem('messages', JSON.stringify(updated));
      });
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Submitted Contact List</h2>

        {messages.length === 0 ? (
          <p className="text-gray-600 italic">No messages submitted yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300 shadow-md rounded-lg">
              <thead>
                <tr className="bg-indigo-100 text-gray-800">
                  <th className="px-4 py-2 border">Name</th>
                  <th className="px-4 py-2 border">Email</th>
                  <th className="px-4 py-2 border">Message</th>
                  <th className="px-4 py-2 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((msg, index) => (
                  <tr key={msg.id || index} className="hover:bg-gray-100">
                    <td className="px-4 py-2 border">{msg.name}</td>
                    <td className="px-4 py-2 border">{msg.email}</td>
                    <td className="px-4 py-2 border">{msg.content || msg.message}</td>
                    <td className="px-4 py-2 border space-x-2">
                      <button
                        onClick={() => {
                          localStorage.setItem('editIndex', index);
                          window.location.href = '/';
                        }}
                        className="text-indigo-600 hover:underline text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="text-red-500 hover:underline text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContactList;
