
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";
import { useAuthStore } from "./useAuthStore";
import { toast } from "react-toastify";

export default function StudentsApp() {
    const navigate = useNavigate();
const [sectionOrder, setSectionOrder] = useState("asc");
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.signOut);

    const displayName =
        user?.user_metadata?.name ?? user?.email ?? "User";

    const isAdmin = user?.app_metadata?.role === "admin";

    const {
        students,
        getRecords,
        deleteRecord,
        clearRecords
    } = useStudentStore();

    const [search, setSearch] = useState("");
    const [sortOrder, setSortOrder] = useState(null);

    useEffect(() => {
        getRecords();
    }, [getRecords]);

    async function handleLogout() {
        const result = await logout();

        if (result.success) {
            clearRecords();
            toast.success("Signed Out successfully!");
            navigate("/");
        } else {
            toast.error(result.message);
        }
    }

    async function removeStudent(id) {
        const result = await deleteRecord(id);

        if (result.success) {
            toast.success("Student deleted successfully!");
        } else {
            toast.error(result.message);
        }
    }

    function handleSort() {
        setSortOrder((previous) => {
            if (previous === null || previous === "desc") {
                return "asc";
            }

            return "desc";
        });
    }

    const filteredStudents = students
        .filter((student) =>
            `${student.student_id ?? ""} ${student.name} ${student.section} ${student.roll_number ?? ""}`
                .toLowerCase()
                .includes(search.toLowerCase())
        )
        .sort((a, b) => {
            if (sortOrder === "asc") {
                return Number(a.marks) - Number(b.marks);
            }

            if (sortOrder === "desc") {
                return Number(b.marks) - Number(a.marks);
            }

            return 0;
        });

    return (
        <div className="hf bg20">

            <header className="bg50 fxc jsb p3">
                <div>LOGO</div>

                <div className="fxc">
                    <span>{displayName}</span>

                    <button
                        className="bg10"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </header>

            <main className="students-container p2">

                <h2 className="mb2">
                    Student Examination Results
                </h2>

                <div className="student-toolbar mb2">

                    <input
                        type="text"
                        className="search-box"
                        placeholder="Search students..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    {isAdmin && (
                        <button
                            className="bg50 btn2"
                            onClick={() => navigate("/add")}
                        >
                            + Add Record
                        </button>
                    )}

                </div>

                <div className={`student-header bg50 br2 ${isAdmin ? "admin-grid" : "member-grid"}`}>
                    <span>S.No.</span>
                    <span>Section</span>
                    <span>Student ID</span>
                    <span>Name</span>

                    <span className="marks-heading">
                        Marks

                        <button
                            type="button"
                            className="sort-button"
                            onClick={handleSort}
                            title="Sort by marks"
                        >
                            {sortOrder === "asc" ? "↑" :
                             sortOrder === "desc" ? "↓" : "↕"}
                        </button>
                    </span>

                    {isAdmin && <span>Actions</span>}
                </div>

                {filteredStudents.length === 0 ? (
                    <p className="p2">
                        No student records found.
                    </p>
                ) : (
                    filteredStudents.map((student, index) => (
                        <div
                            key={student.id}
                            className={`student-row bg71 br2 ${isAdmin ? "admin-grid" : "member-grid"}`}
                        >
                            <span>{index + 1}</span>
                            <span>{student.section}</span>
                            <span>{student.student_id}</span>
                            <span>{student.name}</span>
                            <span>{student.marks}</span>

                            {isAdmin && (
                                <div className="actions">
                                    <button
                                        className="bg50 btn1"
                                        onClick={() => navigate(`/update/${student.id}`)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="bg30 btn1"
                                        onClick={() => removeStudent(student.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}

                <p className="mt2">
                    Total Students: {filteredStudents.length}
                </p>

            </main>
        </div>
    );
}
