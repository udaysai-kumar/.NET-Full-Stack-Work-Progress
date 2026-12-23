namespace BankingManagement.Models;
public class TransactionRecord
{
    public int TransactionId { get; init; }
    public string TransactionType { get; init; } = "";
    public decimal TransactionAmount { get; init; }
    public DateTime TransactionDate { get; init; }
    public decimal RemainingBalance { get; init; }
}
