using BankingManagement.Models;
using BankingManagement.Utilities;
namespace BankingManagement.Services;
public class BankingMenuService
{
    private readonly BankAccount account;
    public BankingMenuService(BankAccount seed)=>account=seed;
    public void Run(){bool exit=false;do{Console.Clear();DisplayMenu();var choice=ConsoleHelper.ReadInt("Enter your choice: ");Console.Clear();switch(choice){case 1:account.CreateAccount();break;case 2:account.Deposit(ConsoleHelper.ReadDecimal("Deposit amount: "));break;case 3:account.Withdraw(ConsoleHelper.ReadDecimal("Withdrawal amount: "));break;case 4:ConsoleHelper.Header("Balance");ConsoleHelper.Label("Current Balance",$"Rs. {account.CheckBalance():N2}");break;case 5:account.DisplayAccountDetails();break;case 6:account.DisplayTransactions();break;case 7:ConsoleHelper.Header("Interest");ConsoleHelper.Label("Annual interest",$"Rs. {account.CalculateInterest():N2}");break;case 9:BankAccount.DisplayBankStatistics();break;case 10:exit=true;break;default:ConsoleHelper.Status("Invalid option. Choose 1-10.",ConsoleColor.Red);break;}if(!exit)ConsoleHelper.Pause();}while(!exit);}
    public static void DisplayMenu(){ConsoleHelper.Header("Banking Management System");Console.WriteLine("  1. Create Bank Account       6. Display Transaction History");Console.WriteLine("  2. Deposit Amount            7. Calculate Interest");Console.WriteLine("  3. Withdraw Amount           8. Transfer Amount");Console.WriteLine("  4. Check Balance             9. Display Bank Statistics");Console.WriteLine("  5. Display Account Details  10. Exit");}
}
