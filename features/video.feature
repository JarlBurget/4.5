Feature: Video popup avamine ja sulgemine

  Scenario: Video avamine ja sulgemine avalehel
    Given Kasutaja on avalehel video jaoks
    When Kasutaja klikib "Video" nupul
    Then Kuvatakse video popup
    When Kasutaja klikib X nupul popupis
    Then Popup sulgub
