Feature: Kaardisüsteemi test mängu lehel

  Scenario: Kasutaja vaatab erinevaid kaarte ja interakteerib nendega
    Given Kasutaja on mängu lehel kaardisüsteemi jaoks
    When Kasutaja klikib vähemalt ühel kaardil
    Then Kuvatakse küsimuste modal kaardile
