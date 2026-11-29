
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";
import { toast } from "react-toastify";

export default function UpdateForm() {
    const navigate = useNavigate();
    const { id } = useParams();

    const students = useStudentStore((state) => state.students);
    const getRecords = useStudentStore((state) => state.getRecords);
    const updateRecord = useStudentStore((state) => state.updateRecord);

    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);

    const [formData, setFormData] = useState({
        student_id: "",
        name: "",
        section: "",
        marks: "",
    });

    useEffect(() => {
        let active = true;

        const loadStudent = async () => {
            setIsFetching(true);

            let currentStudents = useStudentStore.getState().students;

            if (!currentStudents.some((student) => String(student.id) === id)) {
                const result = await getRecords();

                if (!result.success) {
                    if (active) {
                        toast.error(result.message);
                        setIsFetching(false);
                    }
                    return;
                }

                currentStudents = useStudentStore.getState().students;
            }

            const student = currentStudents.find(
                (item) => String(item.id) === id
            );

            if (active) {
                if (student) {
                    setFormData({
                        student_id: student.student_id ?? "",
                        name: student.name ?? "",
                        section: student.section ?? "",
                        marks: student.marks ?? "",
                    });
                } else {
                    toast.error("Student record not found.");
                }

                setIsFetching(false);
            }
        };

        loadStudent();

        return () => {
            active = false;
        };
    }, [id, getRecords]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const studentData = {
                student_id: formData.student_id.trim(),
                name: formData.name,
                section: formData.section,
                marks: Number(formData.marks),
            };

            const result = await updateRecord(Number(id), studentData);

            if (result.success) {
                toast.success("Student record updated successfully!");
                navigate("/students");
            } else {
                toast.error(result.message);
            }
        } catch (error) {
            toast.error(error.message || "Update failed.");
        } finally {
            setIsLoading(false);
        }
    };

    if (isFetching) {
        return <p className="p3">Loading student record...</p>;
    }

    return (
        <div
            className="hf fyc p3 bg71"
            style={{ minHeight: "100vh", width: "100%" }}
        >
            <h2>Update Student Record</h2>

            <form
                onSubmit={handleSubmit}
                className="fy bg70 p4 br2"
                style={{ width: "275px" }}
            >
                <button
                    type="button"
                    className="bg31"
                    onClick={() => navigate("/students")}
                    style={{ marginLeft: "auto", display: "block" }}
                >
                    Cancel
                </button>

                <div>
                    <label>Student ID</label>
                    <input
                        type="text"
                        name="student_id"
                        placeholder="Student ID"
                        value={formData.student_id}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Section</label>
                    <input
                        type="text"
                        name="section"
                        placeholder="Section"
                        value={formData.section}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Marks</label>
                    <input
                        type="number"
                        name="marks"
                        placeholder="Marks"
                        value={formData.marks}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="bg50 mt2"
                >
                    {isLoading ? "Updating..." : "Update Record"}
                </button>
            </form>
        </div>
    );
}
