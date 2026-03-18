import React from "react";
import { Employee } from "@/data/types";

type EmployeeDetailsCardProps = {
  employee: Employee;
};

const EmployeeDetailsCard = ({ employee }: EmployeeDetailsCardProps) => {
  return (
    <div className="bg-white shadow rounded p-6 space-y-10">
      {/* PERSONAL INFORMATION */}
      <section>
        <h2 className="text-lg font-semibold border-b pb-2 mb-4">
          I. Personal Information
        </h2>
        {/* personalInformation */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex flex-col space-y-3">
            <p>
              <strong>SURNAME: </strong>{" "}
              {employee?.personalInformation?.surname}
            </p>
            <p>
              <strong>FIRST NAME: </strong>
              {employee?.personalInformation?.firstName}
            </p>
            <p>
              <strong>MIDDLE NAME: </strong>
              {employee?.personalInformation?.middleName}
            </p>

            <p>
              <strong>Date of Birth:</strong>{" "}
              {employee?.personalInformation?.dateOfBirth}
            </p>
            <p>
              <strong>Place of Birth:</strong>{" "}
              {employee?.personalInformation?.placeOfBirth}
            </p>
            <p>
              <strong>Sex:</strong> {employee?.personalInformation?.sex}
            </p>
            <p>
              <strong>Civil Status:</strong>{" "}
              {employee?.personalInformation?.civilStatus}
            </p>
            <p>
              <strong>Height:</strong> {employee?.personalInformation?.height} m
            </p>
            <p>
              <strong>Weight:</strong> {employee?.personalInformation?.weight}{" "}
              kg
            </p>
            <p>
              <strong>Blood Type:</strong>{" "}
              {employee?.personalInformation?.bloodType}
            </p>
            <p>
              <strong>GSIS ID:</strong> {employee?.personalInformation?.gsisID}
            </p>
          </div>
          <div className="flex flex-col space-y-3">
            <p>
              <strong>Pag-IBIG ID:</strong>{" "}
              {employee?.personalInformation?.pagibigID}
            </p>
            <p>
              <strong>PhilHealth ID:</strong>{" "}
              {employee?.personalInformation?.philhealthID}
            </p>
            <p>
              <strong>SSS No:</strong> {employee?.personalInformation?.sssNo}
            </p>
            <p>
              <strong>TIN No:</strong> {employee?.personalInformation?.tinNo}
            </p>
            <p>
              <strong>Agency Employee No:</strong>{" "}
              {employee?.personalInformation?.agencyEmployeeNo}
            </p>

            <p>
              <strong>Citizenship:</strong>{" "}
              {employee?.personalInformation?.citizenship}
            </p>

            <p className="col-span-2">
              <strong>Residential Address:</strong>{" "}
              {employee?.personalInformation?.residentialAddress}
            </p>

            <p className="col-span-2">
              <strong>Permanent Address:</strong>{" "}
              {employee?.personalInformation?.permanentAddress}
            </p>

            <p>
              <strong>Telephone:</strong>{" "}
              {employee?.personalInformation?.telephone}
            </p>
            <p>
              <strong>Mobile:</strong> {employee?.personalInformation?.mobile}
            </p>
            <p>
              <strong>Email:</strong> {employee?.personalInformation?.email}
            </p>
          </div>
        </div>
      </section>

      {/* FAMILY BACKGROUND */}
      <section>
        <h2 className="text-lg font-semibold border-b pb-2 mb-4">
          II. Family Background
        </h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-2 text-sm">
            <p>
              <strong>Spouse&apos;s SURNAME:</strong>{" "}
              {employee?.familyBackground?.spouseSurname}
            </p>
            <p>
              <strong>Spouse FIRST NAME:</strong>{" "}
              {employee?.familyBackground?.spouseFirstName}
            </p>
            <p>
              <strong>Spouse MIDDLE NAME:</strong>{" "}
              {employee?.familyBackground?.spouseMiddleName}
            </p>
            <p>
              <strong>Spouse Occupation:</strong>{" "}
              {employee?.familyBackground?.spouseOccupation}
            </p>
            <p>
              <strong>Spouse Employer:</strong>{" "}
              {employee?.familyBackground?.spouseEmployer}
            </p>
            <p>
              <strong>Spouse Business Address:</strong>{" "}
              {employee?.familyBackground?.spouseBusinessAddress}
            </p>
            <p>
              <strong>Spouse Telephone:</strong>{" "}
              {employee?.familyBackground?.spouseTelephone}
            </p>

            <p>
              <strong>Father&apos;s Name:</strong>{" "}
              {employee?.familyBackground?.fatherName}
            </p>
            <p>
              <strong>Mother&apos;s Name:</strong>{" "}
              {employee?.familyBackground?.motherName}
            </p>
          </div>
          <div>
            <table className="w-full border text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border p-2">Child&apos;s Name</th>
                  <th className="border p-2">Date of Birth</th>
                </tr>
              </thead>
              <tbody>
                {employee?.familyBackground?.children?.map((child, index) => (
                  <tr key={index}>
                    <td className="border p-2">{child.fullName}</td>
                    <td className="border p-2">{child.dateOfBirth}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* EDUCATIONAL BACKGROUND */}
      <section>
        <h2 className="text-lg font-semibold border-b pb-2 mb-4">
          III. Educational Background
        </h2>

        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Level</th>
              <th className="border p-2">School</th>
              <th className="border p-2">Degree/Course</th>
              <th className="border p-2">From</th>
              <th className="border p-2">To</th>
              <th className="border p-2">Units Earned</th>
              <th className="border p-2">Year Graduated</th>
              <th className="border p-2">Honors</th>
            </tr>
          </thead>

          <tbody>
            {employee?.educationalBackground?.map((edu, index) => (
              <tr key={index}>
                <td className="border p-2">{edu.level}</td>
                <td className="border p-2">{edu.school}</td>
                <td className="border p-2">{edu.degree}</td>
                <td className="border p-2">{edu.from}</td>
                <td className="border p-2">{edu.to}</td>
                <td className="border p-2">{edu.unitsEarned}</td>
                <td className="border p-2">{edu.yearGraduated}</td>
                <td className="border p-2">{edu.honors}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* CIVIL SERVICE ELIGIBILITY */}
      <section>
        <h2 className="text-lg font-semibold border-b pb-2 mb-4">
          IV. Civil Service Eligibility
        </h2>

        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Eligibility</th>
              <th className="border p-2">Rating</th>
              <th className="border p-2">Exam Date</th>
              <th className="border p-2">Exam Place</th>
              <th className="border p-2">License No</th>
              <th className="border p-2">Validity</th>
            </tr>
          </thead>

          <tbody>
            {employee?.civilServiceEligibility?.map((item, index) => (
              <tr key={index}>
                <td className="border p-2">{item.eligibility}</td>
                <td className="border p-2">{item.rating}</td>
                <td className="border p-2">{item.examDate}</td>
                <td className="border p-2">{item.examPlace}</td>
                <td className="border p-2">{item.licenseNumber}</td>
                <td className="border p-2">{item.validity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* WORK EXPERIENCE */}
      <section>
        <h2 className="text-lg font-semibold border-b pb-2 mb-4">
          V. Work Experience
        </h2>

        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">From</th>
              <th className="border p-2">To</th>
              <th className="border p-2">Position</th>
              <th className="border p-2">Department/Agency</th>
              <th className="border p-2">Salary</th>
              <th className="border p-2">Pay Grade</th>
              <th className="border p-2">Appointment Status</th>
              <th className="border p-2">Gov Service</th>
            </tr>
          </thead>

          <tbody>
            {employee?.workExperience?.map((work, index) => (
              <tr key={index}>
                <td className="border p-2">{work.from}</td>
                <td className="border p-2">{work.to}</td>
                <td className="border p-2">{work.position}</td>
                <td className="border p-2">{work.department}</td>
                <td className="border p-2">{work.salary}</td>
                <td className="border p-2">{work.payGrade}</td>
                <td className="border p-2">{work.appointmentStatus}</td>
                <td className="border p-2">{work.govService}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {/* VOLUNTARY WORK */}
      <section>
        <h2 className="text-lg font-semibold border-b pb-2 mb-4">
          VI. Voluntary Work Involvement
        </h2>

        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Organization Name & Address</th>
              <th className="border p-2">From</th>
              <th className="border p-2">To</th>
              <th className="border p-2">Number of Hours</th>
              <th className="border p-2">Position / Nature of Work</th>
            </tr>
          </thead>

          <tbody>
            {employee?.voluntaryWork?.map((work, index) => (
              <tr key={index}>
                <td className="border p-2">{work.organization}</td>
                <td className="border p-2">{work.from}</td>
                <td className="border p-2">{work.to}</td>
                <td className="border p-2">{work.hours}</td>
                <td className="border p-2">{work.position}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {/* TRAINING PROGRAMS */}
      <section>
        <h2 className="text-lg font-semibold border-b pb-2 mb-4">
          VII. Learning and Development (L&D) / Training Programs
        </h2>

        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Training Program</th>
              <th className="border p-2">From</th>
              <th className="border p-2">To</th>
              <th className="border p-2">Hours</th>
              <th className="border p-2">Type of LD</th>
              <th className="border p-2">Conducted By</th>
            </tr>
          </thead>

          <tbody>
            {employee?.trainingPrograms?.map((training, index) => (
              <tr key={index}>
                <td className="border p-2">{training.title}</td>
                <td className="border p-2">{training.from}</td>
                <td className="border p-2">{training.to}</td>
                <td className="border p-2">{training.hours}</td>
                <td className="border p-2">{training.type}</td>
                <td className="border p-2">{training.conductedBy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {/* OTHER INFORMATION */}
      <section>
        <h2 className="text-lg font-semibold border-b pb-2 mb-4">
          VIII. Other Information
        </h2>

        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Special Skills and Hobbies</th>
              <th className="border p-2">
                Non-Academic Distinctions / Recognition
              </th>
              <th className="border p-2">
                Membership in Association / Organization
              </th>
            </tr>
          </thead>

          <tbody>
            {employee?.otherInformation?.map((info, index) => (
              <tr key={index}>
                <td className="border p-2">{info.skills}</td>
                <td className="border p-2">{info.recognition}</td>
                <td className="border p-2">{info.membership}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default EmployeeDetailsCard;
