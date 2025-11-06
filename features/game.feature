Feature: Mängu alustamine ja kaardiga interaktsioon

  Scenario: Kasutaja klikib "Mängi" ja avab Java kaardi
    Given Kasutaja on avalehel mängu jaoks
    When Kasutaja klikib "Mängi" nupul
    Then Kasutaja suunatakse mängu lehele
    And Kasutaja näeb Java kaarti ja klikib sellel
    And Kuvatakse küsimuste modal mängule