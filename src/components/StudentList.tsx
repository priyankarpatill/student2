
import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import { Student } from '../types/student';
import LoadingSpinner from './LoadingSpinner';

interface StudentListProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
  loading: boolean;
}

const StudentList: React.FC<StudentListProps> = ({
  students,
  onEdit,
  onDelete,
  loading,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterField, setFilterField] = useState<'name' | 'email' | 'age'>('name');

  const filteredStudents = students.filter((student) => {
    const value = student[filterField].toString().toLowerCase();
    return value.includes(searchTerm.toLowerCase());
  });

  const downloadExcel = () => {
    const dataToExport = searchTerm ? filteredStudents : students;

    const worksheet = XLSX.utils.json_to_sheet(
      dataToExport.map(({ id, ...rest }) => rest)
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Students');

    XLSX.writeFile(
      workbook,
      `students_${new Date().toISOString().split('T')[0]}.xlsx`
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <select
            value={filterField}
            onChange={(e) => setFilterField(e.target.value as any)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="name">Name</option>
            <option value="email">Email</option>
            <option value="age">Age</option>
          </select>

          <input
            type="text"
            placeholder={`Search by ${filterField}`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-2 border rounded-md w-full sm:w-64"
          />
        </div>

        <button
          onClick={downloadExcel}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Download {searchTerm ? 'Filtered' : 'All'} Data
        </button>
      </div>

      {/* Mobile View */}
      <div className="grid gap-4 sm:hidden">
        {filteredStudents.map((student) => (
          <div
            key={student.id}
            className="border rounded-lg p-4 shadow-sm"
          >
            <p className="font-semibold text-gray-800">
              {student.name}
            </p>

            <p className="text-sm text-gray-600 mt-1">
              Email: {student.email}
            </p>

            <p className="text-sm text-gray-600 mt-1">
              Age: {student.age}
            </p>

            <div className="flex gap-4 mt-3">
              <button
                onClick={() => onEdit(student)}
                className="text-blue-600 font-medium"
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(student.id)}
                className="text-red-600 font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Age
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  {student.name}
                </td>

                <td className="px-6 py-4">
                  {student.email}
                </td>

                <td className="px-6 py-4">
                  {student.age}
                </td>

                <td className="px-6 py-4">
                  <button
                    onClick={() => onEdit(student)}
                    className="text-blue-600 mr-4"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(student.id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Count */}
      <div className="mt-4 text-sm text-gray-600">
        Showing {filteredStudents.length} of {students.length} students
      </div>

    </div>
  );
};

export default StudentList;

