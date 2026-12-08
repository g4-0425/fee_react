
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";
import { useAuthStore } from "./useAuthStore";
import { toast } from "react-toastify";

export default function StudentsApp() {
    const navigate = useNavigate();

    // USER AUTHENTICATION
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.signOut);

    const displayName =
        user?.user_metadata?.name ?? user?.email ?? "User";

    const isAdmin = user?.app_metadata?.role === "admin";

    // ZUSTAND STORE
    const {
        students,
        getRecords,
        deleteRecord,
        clearRecords
    } = useStudentStore();

    // SEARCH AND SORTING
    const [search, setSearch] = useState("");
    const [sortOrder, setSortOrder] = useState(null);

    // PAGINATION
    const [currentPage, setCurrentPage] = useState(1);
    const studentsPerPage = 5;

    // DELETE MODAL
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // FETCH STUDENT RECORDS
    useEffect(() => {
        getRecords();
    }, [getRecords]);

    // LOGOUT FUNCTION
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

    // DELETE STUDENT FUNCTION
    async function removeStudent() {
        if (!selectedStudent || isDeleting) return;

        setIsDeleting(true);

        try {
            const result = await deleteRecord(selectedStudent.id);

            if (result.success) {
                toast.success("Student deleted successfully!");
                setSelectedStudent(null);
            } else {
                toast.error(result.message);
            }
        } catch (error) {
            toast.error("Something went wrong while deleting.");
        } finally {
            setIsDeleting(false);
        }
    }

    // SORT MARKS
    function handleSort() {
        setSortOrder((previous) => {
            if (previous === null || previous === "desc") {
                return "asc";
            }

            return "desc";
        });

        setCurrentPage(1);
    }

    // SEARCH AND FILTER STUDENTS
    const filteredStudents = students
        .filter((student) =>
            `${student.student_id ?? ""} ${student.name ?? ""} ${student.section ?? ""} ${student.roll_number ?? ""}`
                .toLowerCase()
                .includes(search.toLowerCase())
        )

        // SORT STUDENTS BY MARKS
        .sort((a, b) => {
            if (sortOrder === "asc") {
                return Number(a.marks) - Number(b.marks);
            }

            if (sortOrder === "desc") {
                return Number(b.marks) - Number(a.marks);
            }

            return 0;
        });

    // TOTAL PAGES
    const totalPages = Math.ceil(
        filteredStudents.length / studentsPerPage
    );

    // ENSURE CURRENT PAGE IS VALID
    const safePage = Math.min(
        currentPage,
        Math.max(totalPages, 1)
    );

    // UPDATE PAGE IF RECORDS ARE DELETED
    useEffect(() => {
        if (currentPage !== safePage) {
            setCurrentPage(safePage);
        }
    }, [currentPage, safePage]);

    // CALCULATE INDEXES
    const indexOfLastStudent = safePage * studentsPerPage;

    const indexOfFirstStudent =
        indexOfLastStudent - studentsPerPage;

    // GET FIVE STUDENTS FOR CURRENT PAGE
    const currentStudents = filteredStudents.slice(
        indexOfFirstStudent,
        indexOfLastStudent
    );

    // PREVIOUS PAGE
    function handlePrevious() {
        setCurrentPage((previous) =>
            Math.max(previous - 1, 1)
        );
    }

    // NEXT PAGE
    function handleNext() {
        setCurrentPage((previous) =>
            Math.min(previous + 1, totalPages)
        );
    }

    return (
        <div className="hf bg20">

            {/* HEADER */}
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

                {/* SEARCH AND ADD RECORD */}
                <div className="student-toolbar mb2">

                    <input
                        type="text"
                        className="search-box"
                        placeholder="Search students..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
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

                {/* TABLE HEADER */}
                <div
                    className={`student-header bg50 br2 ${
                        isAdmin ? "admin-grid" : "member-grid"
                    }`}
                >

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

                {/* STUDENT RECORDS */}
                {filteredStudents.length === 0 ? (

                    <p className="p2">
                        No student records found.
                    </p>

                ) : (

                    currentStudents.map((student, index) => (

                        <div
                            key={student.id}
                            className={`student-row bg71 br2 ${
                                isAdmin ? "admin-grid" : "member-grid"
                            }`}
                        >

                            <span>
                                {indexOfFirstStudent + index + 1}
                            </span>

                            <span>{student.section}</span>

                            <span>{student.student_id}</span>

                            <span>{student.name}</span>

                            <span>{student.marks}</span>

                            {/* ADMIN ACTIONS */}
                            {isAdmin && (

                                <div className="actions">

                                    <button
                                        className="bg50 btn1"
                                        onClick={() =>
                                            navigate(`/update/${student.id}`)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="bg30 btn1"
                                        onClick={() =>
                                            setSelectedStudent(student)
                                        }
                                    >
                                        Delete
                                    </button>

                                </div>

                            )}

                        </div>

                    ))

                )}

                {/* PAGINATION */}
                {filteredStudents.length > 0 && (

                    <div className="pagination">

                        <button
                            className="bg50"
                            onClick={handlePrevious}
                            disabled={safePage === 1}
                        >
                            Previous
                        </button>

                        <span className="page-info">
                            Page {safePage} of {totalPages}
                        </span>

                        <button
                            className="bg50"
                            onClick={handleNext}
                            disabled={safePage === totalPages}
                        >
                            Next
                        </button>

                    </div>

                )}

                {/* TOTAL STUDENTS */}
                <p className="mt2">
                    Total Students: {filteredStudents.length}
                </p>

                {filteredStudents.length > 0 && (

                    <p className="mt1">
                        Showing {indexOfFirstStudent + 1} - {
                            Math.min(
                                indexOfLastStudent,
                                filteredStudents.length
                            )
                        } of {filteredStudents.length} students
                    </p>

                )}

                {/* DELETE CONFIRMATION MODAL */}
                {isAdmin && selectedStudent && (

                    <div
                        className="modal-overlay"
                        onClick={() => {
                            if (!isDeleting) {
                                setSelectedStudent(null);
                            }
                        }}
                    >

                        <div
                            className="delete-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="delete-modal-title"
                            onClick={(e) => e.stopPropagation()}
                        >

                            <h2 id="delete-modal-title">
                                Are you sure?
                            </h2>

                            <p>
                                You want to delete this student?
                            </p>

                            <div className="modal-actions">

                                <button
                                    className="confirm-delete-btn"
                                    onClick={removeStudent}
                                    disabled={isDeleting}
                                >
                                    {isDeleting
                                        ? "Deleting..."
                                        : "Yes, Delete"}
                                </button>

                                <button
                                    className="cancel-btn"
                                    onClick={() =>
                                        setSelectedStudent(null)
                                    }
                                    disabled={isDeleting}
                                >
                                    Cancel
                                </button>

                            </div>

                        </div>

                    </div>

                )}

            </main>

        </div>
    );
}
