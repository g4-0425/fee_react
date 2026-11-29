
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";
import { toast } from "react-toastify";

export default function AddForm() {
    const navigate = useNavigate();
    const addRecord = useStudentStore((state) => state.addRecord);

    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        student_id: "",
        name: "",
        section: "",
        marks: "",
    });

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
                ...formData,
                student_id: formData.student_id.trim(),
                marks: Number(formData.marks),
            };

            const result = await addRecord(studentData);

            if (result.success) {
                toast.success("Student added successfully!");
                navigate("/students");
            } else {
                toast.error(result.message);
            }
        } catch (error) {
            toast.error(error.message || "Could not add student.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="add-form-container bg20">
            <form onSubmit={handleSubmit} className="add-form-box">

                <h2>Add Student Record</h2>

                <button
                    type="button"
                    className="bg31 btn1"
                    onClick={() => navigate("/students")}
                    style={{ alignSelf: "flex-end" }}
                >
                    Cancel
                </button>

                <div>
                    <label>Student ID</label>
                    <input
                        type="text"
                        placeholder="Enter Student ID"
                        name="student_id"
                        value={formData.student_id}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Section</label>
                    <input
                        type="text"
                        placeholder="Enter Section"
                        name="section"
                        value={formData.section}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Name</label>
                    <input
                        type="text"
                        placeholder="Enter Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Marks</label>
                    <input
                        type="number"
                        placeholder="Enter Marks"
                        name="marks"
                        value={formData.marks}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="bg50 btn2"
                    disabled={isLoading}
                >
                    {isLoading ? "Adding..." : "Add Student"}
                </button>

            </form>
        </div>
    );
}
