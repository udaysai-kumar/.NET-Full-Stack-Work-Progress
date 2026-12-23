namespace BankingManagement.Utilities;
public static class ConsoleHelper
{
    public static void Header(string title) { Console.ForegroundColor = ConsoleColor.Cyan; Console.WriteLine($"\n==== {title.ToUpperInvariant()} =================================================="); Console.ResetColor(); }
    public static void Section(string title) { Console.ForegroundColor = ConsoleColor.White; Console.WriteLine($"\n---- {title} --------------------------------------------------"); Console.ResetColor(); }
    public static void Status(string message, ConsoleColor color) { var p = Console.ForegroundColor; try { Console.ForegroundColor = color; Console.WriteLine(message); } finally { Console.ForegroundColor = p; } }
    public static void Label(string label, object? value) => Console.WriteLine($"{label.PadRight(24)}: {value}");
    public static void Pause() { Console.WriteLine("\nPress any key to continue..."); Console.ReadKey(true); }
    public static decimal ReadDecimal(string prompt, bool allowZero = false) { while (true) { Console.Write(prompt); if (decimal.TryParse(Console.ReadLine(), out var v) && (allowZero ? v >= 0 : v > 0)) return v; Status("Invalid amount. Try again.", ConsoleColor.Red); } }
    public static int ReadInt(string prompt) { while (true) { Console.Write(prompt); if (int.TryParse(Console.ReadLine(), out var v)) return v; Status("Invalid number. Try again.", ConsoleColor.Red); } }
}
