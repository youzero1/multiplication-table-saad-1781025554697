export default function TableOfEleven() {
  const rows = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div>
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Table of 11
        </h1>
        <table className="border-collapse">
          <tbody>
            {rows.map((n) => (
              <tr key={n}>
                <td className="px-4 py-2 text-xl text-gray-700 text-right font-medium">
                  11
                </td>
                <td className="px-4 py-2 text-xl text-gray-500">&times;</td>
                <td className="px-4 py-2 text-xl text-gray-700 font-medium">
                  {n}
                </td>
                <td className="px-4 py-2 text-xl text-gray-500">=</td>
                <td className="px-4 py-2 text-xl text-gray-900 font-bold">
                  {11 * n}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
