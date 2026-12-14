
            let name = prompt("Enter Employee Name");

            let basic = Number(prompt("Enter Basic Salary"));

            let house = Number(prompt("Enter House Allowance"));

            let medical = Number(prompt("Enter Medical Allowance"));

            let tax = Number(prompt("Enter Tax Amount"));

            let bonus = Number(prompt("Enter Bonus"));

            let gross = basic;

            gross += house;
            gross += medical;
            gross += bonus;

            let net = gross;

            net -= tax;
            let annual = net * 12;
            let average = annual / 12;


            document.write(`

                <h2 class="text-xl font-bold text-gray-700 mb-4">
                     Employee Information
                </h2>

                <div class="bg-gray-50 p-5 rounded-lg space-y-3">

                    <p>Employee Name: <b>${name}</b></p>

                    <p>Basic Salary: <b>Rs. ${basic}</b></p>

                    <p>House Allowance: <b>Rs. ${house}</b></p>

                    <p>Medical Allowance: <b>Rs. ${medical}</b></p>

                    <p>Tax Amount: <b>Rs. ${tax}</b></p>

                    <p>Bonus: <b>Rs. ${bonus}</b></p>

                </div>

              <h2 class="text-xl font-bold text-blue-700 mt-6 mb-4">
                   Salary Calculation
               </h2>

            <div class="bg-blue-50 p-5 rounded-lg space-y-4">

                    <p class="flex justify-between">
                        Gross Salary:
                        <b>Rs. ${gross}</b>
                    </p>

                    <p class="flex justify-between">
                        Net Salary:
                        <b class="text-green-700">Rs. ${net}</b>
                    </p>

                    <p class="flex justify-between">
                        Annual Salary:
                        <b>Rs. ${annual}</b>
                    </p>

                    <p class="flex justify-between">
                        Average Monthly Salary:
                        <b>Rs. ${average}</b>
                    </p>

                </div>

            `);
