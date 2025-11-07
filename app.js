const employees = [
    {name: "Ali Khan", phone: "0300-1234567", address: "Karachi", salary: "20000", role: "Manager"},
    {name: "Sara Ahmed", phone: "0301-7654321", address: "Karachi", salary: "15000", role: "Accountant"},
    {name: "Usman Riaz", phone: "0302-9876543", address: "Islamabad", salary: "18000", role: "Developer"},
    {name: "Ayesha Malik", phone: "0303-1237890", address: "Karachi", salary: "16000", role: "HR"},
    {name: "Zain Saad", phone: "0304-4561230", address: "Quetta", salary: "19000", role: "Developer"},
    {name: "Hina Shah", phone: "0305-7890123", address: "Multan", salary: "17000", role: "Designer"}
];

const tableBody = document.getElementById('tableBody');
const searchInput = document.getElementById('searchInput');
function displayEmployees(filteredEmployees) {
    tableBody.innerHTML = "";
    filteredEmployees.forEach(emp => {
        const row = document.createElement('tr');
        row.className = "hover:bg-gray-100";
        row.innerHTML = `
            <td class="border border-gray-300 px-4 py-2">${emp.name}</td>
            <td class="border border-gray-300 px-4 py-2">${emp.phone}</td>
            <td class="border border-gray-300 px-4 py-2">${emp.address}</td>
            <td class="border border-gray-300 px-4 py-2">${emp.salary}</td>
            <td class="border border-gray-300 px-4 py-2">${emp.role}</td>
        `;
        tableBody.appendChild(row);
    });
}
displayEmployees(employees);
searchInput.addEventListener('input', function() {
    const searchText = searchInput.value.toLowerCase();
    const filtered = employees.filter(emp => emp.name.toLowerCase().includes(searchText));
    displayEmployees(filtered);
});
