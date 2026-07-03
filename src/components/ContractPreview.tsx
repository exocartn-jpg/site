import React from 'react';
import { Contract } from '../types/Contract';

interface ContractPreviewProps {
  contract: Contract;
}

export const ContractPreview: React.FC<ContractPreviewProps> = ({
  contract,
}) => {
  const handlePrint = () => {
    // Create a new window with only the contract content
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Veuillez autoriser les pop-ups pour imprimer le contrat');
      return;
    }

    // Get the contract content
    const contractContent = document.querySelector('.contract-content');
    if (!contractContent) {
      alert('Contenu du contrat non trouvé');
      return;
    }

    // Write the HTML content to the new window
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Contrat ${contract.contractNumber}</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
              -webkit-print-color-adjust: exact !important;
              color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            
            body {
              font-family: Arial, sans-serif;
              font-size: 12px;
              line-height: 1.3;
              color: black;
              background: white;
            }
            
            @page {
              size: A4;
              margin: 10mm;
            }
            
            table, th, td, div {
              -webkit-print-color-adjust: exact !important;
              color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            
            .print-button {
              display: none !important;
            }
          </style>
        </head>
        <body>
          ${contractContent.outerHTML}
        </body>
      </html>
    `);

    printWindow.document.close();

    // Wait for content to load then print
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  };

  return (
    <div
      className="bg-white mx-auto print:max-w-none print:m-0 contract-content"
      style={{
        fontFamily: 'Arial, sans-serif',
        fontSize: '14px',
        lineHeight: '1.3',
        padding: '0.5mm',
        maxWidth: '210mm',
        minHeight: '297mm',
        boxSizing: 'border-box',
        margin: '0 ',
      }}
    >
      {/* Print Button - Hidden when printing */}
      <div
        className="print-button mb-4 text-center"
        style={{ marginBottom: '16px' }}
      >
        <button
          onClick={handlePrint}
          style={{
            backgroundColor: '#2563eb',
            color: 'white',
            padding: '8px 24px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#1d4ed8')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#2563eb')}
        >
          🖨️ Imprimer le Contrat
        </button>
      </div>

      {/* Header */}
      <div
        style={{
          border: '2px solid black',
          marginBottom: '4px',
          backgroundColor: 'white',
        }}
      >
        {/* Top section with logo and title */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px',
            borderBottom: '1px solid black',
            backgroundColor: '#f5f5f5',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Logo */}
            <img
              src="/public/Screenshot_2025-07-14_202017-removebg-preview.png"
              alt="Exotic Rent A Car Logo"
              style={{
                width: '150px',
                height: '70px',
                objectFit: 'contain',
                backgroundColor: 'transparent',
              }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
            <div>
              <div style={{ fontSize: '16px', fontWeight: 'bold' }}>EXOTIC</div>
              <div style={{ fontSize: '12px', fontWeight: 'bold' }}>
                RENT A CAR
              </div>
              <div style={{ fontSize: '8px' }}>27 410 260 - 29 999 467</div>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
              Contrat de Location
            </div>
            <div style={{ fontSize: '16px', fontWeight: 'bold' }}>عقد كراء</div>
          </div>

          <div
            style={{
              textAlign: 'right',
              fontSize: '10px',
              border: '1px solid black',
              padding: '4px',
            }}
          >
            <div style={{ marginBottom: '2px' }}>
              <strong>Adresse:</strong> Route de la Marsa, Km 13 Sidi Daoud
              -Marsa
            </div>
            <div
              style={{
                marginBottom: '2px',
                textAlign: 'right',
                fontSize: '9px',
              }}
            ></div>
            <div style={{ marginBottom: '2px', textAlign: 'left' }}>
              <strong>Tél:</strong> 27 410 260 - 29 999 467
            </div>
            <div style={{ marginBottom: '2px', textAlign: 'left' }}>
              <strong>E-mail:</strong> exocar.tn@gmail.com
            </div>
            <div style={{ marginBottom: '2px', textAlign: 'left' }}>
              <strong>M.F:</strong> 1771542 Y/A/M 000
            </div>
            <div style={{ marginBottom: '2px', textAlign: 'left' }}>
              <strong>RIB:</strong> 12 107000003303507015
            </div>
            <div style={{ marginBottom: '2px', textAlign: 'left' }}>
              <strong>UIB:</strong> Agence Marsa Plage
            </div>
          </div>
        </div>

        {/* Contract number section */}
        <div
          style={{
            textAlign: 'center',
            padding: '4px',
            backgroundColor: 'white',
            fontSize: '16px',
            fontWeight: 'bold',
          }}
        >
          N° {contract.contractNumber}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
        {/* Left Column - Drivers */}
        <div style={{ flex: '1' }}>
          {/* Premier Conducteur */}
          <div
            style={{
              backgroundColor: '#d0d0d0',
              border: '1px solid black',
              marginBottom: '4px',
            }}
          >
            <div
              style={{
                textAlign: 'left',
                fontWeight: 'bold',
                padding: '4px',
                fontSize: '12px',
                backgroundColor: '#b0b0b0',
                borderBottom: '1px solid black',
              }}
            >
              <span>Premier Conducteur</span>
              <span style={{ float: 'right' }}>السائق الأول</span>
            </div>

            <div style={{ padding: '6px', fontSize: '10px' }}>
              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Nom et Prénom</span>
                  <span>الإسم واللقب</span>
                </div>
                <div
                  style={{
                    borderBottom: '1px dotted black',
                    marginTop: '2px',
                    paddingBottom: '2px',
                    minHeight: '14px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '11px',
                  }}
                >
                  {contract.firstDriver.name}
                </div>
              </div>

              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Date & lieu de naissance</span>
                  <span>تاريخ الولادة ومكانها</span>
                </div>
                <div
                  style={{
                    borderBottom: '1px dotted black',
                    marginTop: '2px',
                    paddingBottom: '2px',
                    minHeight: '14px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}
                >
                  {contract.firstDriver.birthDate} -{' '}
                  {contract.firstDriver.birthPlace}
                </div>
              </div>

              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>CIN</span>
                  <span>بطاقة التعريف الوطنية</span>
                </div>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      flex: '1',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.firstDriver.cin}
                  </span>
                  <span style={{ fontSize: '8px' }}>du</span>
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      width: '60px',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.firstDriver.cinIssueDate}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Passeport</span>
                  <span>جواز سفر</span>
                </div>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      flex: '1',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.firstDriver.passport}
                  </span>
                  <span style={{ fontSize: '8px' }}>du</span>
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      width: '60px',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.firstDriver.passportIssueDate}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Permis de Conduire N°</span>
                  <span>رخصة سياقة عدد</span>
                </div>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      flex: '1',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.firstDriver.licenseNumber}
                  </span>
                  <span style={{ fontSize: '8px' }}>du</span>
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      width: '60px',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.firstDriver.licenseIssueDate}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Adresse</span>
                  <span>العنوان</span>
                </div>
                <div
                  style={{
                    borderBottom: '1px dotted black',
                    marginTop: '2px',
                    paddingBottom: '2px',
                    minHeight: '14px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '11px',
                  }}
                >
                  {contract.firstDriver.address}
                </div>
                <div style={{ marginTop: '4px', fontSize: '9px' }}>
                  <span style={{ fontWeight: 'bold' }}>Tél:</span>
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      marginLeft: '4px',
                      paddingBottom: '1px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.firstDriver.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Deuxième Conducteur */}
          <div
            style={{
              backgroundColor: '#d0d0d0',
              border: '1px solid black',
              marginBottom: '4px',
            }}
          >
            <div
              style={{
                textAlign: 'left',
                fontWeight: 'bold',
                padding: '4px',
                fontSize: '12px',
                backgroundColor: '#b0b0b0',
                borderBottom: '1px solid black',
              }}
            >
              <span>Deuxième Conducteur</span>
              <span style={{ float: 'right' }}>السائق الثاني</span>
            </div>

            <div style={{ padding: '6px', fontSize: '10px' }}>
              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Nom et Prénom</span>
                  <span>الإسم واللقب</span>
                </div>
                <div
                  style={{
                    borderBottom: '1px dotted black',
                    marginTop: '2px',
                    paddingBottom: '2px',
                    minHeight: '14px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '11px',
                  }}
                >
                  {contract.secondDriver.name}
                </div>
              </div>

              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Date & lieu de naissance</span>
                  <span>تاريخ الولادة ومكانها</span>
                </div>
                <div
                  style={{
                    borderBottom: '1px dotted black',
                    marginTop: '2px',
                    paddingBottom: '2px',
                    minHeight: '14px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '11px',
                  }}
                >
                  {contract.secondDriver.birthDate} -{' '}
                  {contract.secondDriver.birthPlace}
                </div>
              </div>

              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>CIN</span>
                  <span>بطاقة التعريف الوطنية</span>
                </div>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      flex: '1',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.secondDriver.cin}
                  </span>
                  <span style={{ fontSize: '8px' }}>du</span>
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      width: '60px',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.secondDriver.cinIssueDate}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Passeport</span>
                  <span>جواز سفر</span>
                </div>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      flex: '1',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.secondDriver.passport}
                  </span>
                  <span style={{ fontSize: '8px' }}>du</span>
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      width: '60px',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.secondDriver.passportIssueDate}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Permis de Conduire N°</span>
                  <span>رخصة سياقة عدد</span>
                </div>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      flex: '1',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.secondDriver.licenseNumber}
                  </span>
                  <span style={{ fontSize: '8px' }}>du</span>
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      width: '60px',
                      paddingBottom: '2px',
                      minHeight: '14px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.secondDriver.licenseIssueDate}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Adresse</span>
                  <span>العنوان</span>
                </div>
                <div
                  style={{
                    borderBottom: '1px dotted black',
                    marginTop: '2px',
                    paddingBottom: '2px',
                    minHeight: '14px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '11px',
                  }}
                >
                  {contract.secondDriver.address}
                </div>
                <div style={{ marginTop: '4px', fontSize: '9px' }}>
                  <span style={{ fontWeight: 'bold' }}>Tél:</span>
                  <span
                    style={{
                      borderBottom: '1px dotted black',
                      marginLeft: '4px',
                      paddingBottom: '1px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: '11px',
                    }}
                  >
                    {contract.secondDriver.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Vehicle */}
        <div style={{ flex: '1' }}>
          <div
            style={{
              backgroundColor: '#d0d0d0',
              border: '1px solid black',
              marginBottom: '4px',
            }}
          >
            <div
              style={{
                textAlign: 'left',
                fontWeight: 'bold',
                padding: '4px',
                fontSize: '12px',
                backgroundColor: '#b0b0b0',
                borderBottom: '1px solid black',
              }}
            >
              <span>Véhicule</span>
              <span style={{ float: 'right' }}>السيارة</span>
            </div>

            <div style={{ padding: '6px', fontSize: '10px' }}>
              <div style={{ marginBottom: '4px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Marque & Type</span>
                  <span>النوع و الصنف</span>
                </div>
                <div
                  style={{
                    borderBottom: '1px dotted black',
                    marginTop: '2px',
                    paddingBottom: '2px',
                    minHeight: '14px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '11px',
                  }}
                >
                  {contract.vehicle.makeType}
                </div>
              </div>

              <div style={{ marginBottom: '8px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 'bold',
                  }}
                >
                  <span>Matricule</span>
                  <span>الرقم التسجيلي</span>
                </div>
                <div
                  style={{
                    borderBottom: '1px dotted black',
                    marginTop: '2px',
                    paddingBottom: '2px',
                    minHeight: '14px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '11px',
                  }}
                >
                  {contract.vehicle.registrationNumber}
                </div>
              </div>

              {/* Durée de location */}
              <div style={{ marginBottom: '8px' }}>
                <div
                  style={{
                    textAlign: 'center',
                    fontWeight: 'bold',
                    marginBottom: '4px',
                    backgroundColor: '#b0b0b0',
                    padding: '3px',
                    fontSize: '12px',
                    border: '1px solid black',
                  }}
                >
                  <span>Durée de location</span>
                  <span style={{ float: 'right' }}>مدة الكراء</span>
                </div>

                <table
                  style={{
                    width: '100%',
                    border: '1px solid black',
                    fontSize: '10px',
                    borderCollapse: 'collapse',
                    color: 'black',
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: '#b0b0b0' }}>
                      <th
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                        }}
                      ></th>
                      <th
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                        }}
                      >
                        Date / التاريخ
                      </th>
                      <th
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                        }}
                      >
                        Heure / الساعة
                      </th>
                      <th
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                        }}
                      >
                        Lieu / المكان
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                        }}
                      >
                        Départ
                      </td>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                          textAlign: 'center',
                        }}
                      >
                        {contract.vehicle.departureDate}
                      </td>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                          textAlign: 'center',
                        }}
                      >
                        {contract.vehicle.departureTime}
                      </td>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                          textAlign: 'center',
                        }}
                      >
                        {contract.vehicle.departureLocation}
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                        }}
                      >
                        Retour
                      </td>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                          textAlign: 'center',
                        }}
                      >
                        {contract.vehicle.returnDate}
                      </td>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                          textAlign: 'center',
                        }}
                      >
                        {contract.vehicle.returnTime}
                      </td>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                          textAlign: 'center',
                        }}
                      >
                        {contract.vehicle.returnLocation}
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                        }}
                      >
                        Prolongation
                      </td>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                          textAlign: 'center',
                        }}
                      >
                        {contract.vehicle.prolongationDate}
                      </td>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                          textAlign: 'center',
                        }}
                      >
                        {contract.vehicle.prolongationTime}
                      </td>
                      <td
                        style={{
                          border: '1px solid black',
                          padding: '2px',
                          fontWeight: 'bold',
                          textAlign: 'center',
                        }}
                      ></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Prix et Cautionnement */}
              <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                <div style={{ flex: '1' }}>
                  <div
                    style={{
                      textAlign: 'center',
                      fontWeight: 'bold',
                      marginBottom: '4px',
                      backgroundColor: '#b0b0b0',
                      padding: '3px',
                      fontSize: '10px',
                      border: '1px solid black',
                    }}
                  >
                    <span>PRIX</span>
                    <div>سعر الكراء</div>
                  </div>
                  <div
                    style={{
                      borderBottom: '1px dotted black',
                      paddingBottom: '2px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                      minHeight: '14px',
                    }}
                  >
                    {contract.vehicle.price} TND
                  </div>
                </div>

                <div style={{ flex: '1' }}>
                  <div
                    style={{
                      textAlign: 'center',
                      fontWeight: 'bold',
                      marginBottom: '4px',
                      backgroundColor: '#b0b0b0',
                      padding: '3px',
                      fontSize: '10px',
                      border: '1px solid black',
                    }}
                  >
                    <span>Cautionnement</span>
                    <div>الضمان</div>
                  </div>
                  <div
                    style={{
                      borderBottom: '1px dotted black',
                      paddingBottom: '2px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                      minHeight: '14px',
                    }}
                  >
                    {contract.vehicle.deposit} TND
                  </div>
                </div>
              </div>

              {/* Car diagram - exact replica */}
              <div
                style={{
                  backgroundColor: '#f0f0f0',
                  border: '1px solid black',
                  padding: '8px',
                  color: 'black',
                }}
              >
                <div style={{ textAlign: 'center', marginBottom: '8px' }}>
                  {/* Car diagrams */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      gap: '20px',
                    }}
                  >
                    {/* Top view */}
                    <div style={{ position: 'relative' }}>
                      <svg width="60" height="90" viewBox="0 0 80 120">
                        {/* Car body outline */}
                        <rect
                          x="20"
                          y="10"
                          width="40"
                          height="100"
                          rx="8"
                          fill="none"
                          stroke="black"
                          strokeWidth="2"
                        />

                        {/* Windshield */}
                        <rect
                          x="25"
                          y="15"
                          width="30"
                          height="8"
                          rx="2"
                          fill="none"
                          stroke="black"
                          strokeWidth="1"
                        />

                        {/* Rear window */}
                        <rect
                          x="25"
                          y="97"
                          width="30"
                          height="8"
                          rx="2"
                          fill="none"
                          stroke="black"
                          strokeWidth="1"
                        />

                        {/* Side windows */}
                        <rect
                          x="25"
                          y="30"
                          width="30"
                          height="15"
                          rx="1"
                          fill="none"
                          stroke="black"
                          strokeWidth="1"
                        />
                        <rect
                          x="25"
                          y="75"
                          width="30"
                          height="15"
                          rx="1"
                          fill="none"
                          stroke="black"
                          strokeWidth="1"
                        />

                        {/* Doors */}
                        <line
                          x1="25"
                          y1="50"
                          x2="55"
                          y2="50"
                          stroke="black"
                          strokeWidth="0.5"
                        />
                        <line
                          x1="25"
                          y1="70"
                          x2="55"
                          y2="70"
                          stroke="black"
                          strokeWidth="0.5"
                        />

                        {/* Wheels */}
                        <circle
                          cx="15"
                          cy="25"
                          r="5"
                          fill="none"
                          stroke="black"
                          strokeWidth="2"
                        />
                        <circle
                          cx="65"
                          cy="25"
                          r="5"
                          fill="none"
                          stroke="black"
                          strokeWidth="2"
                        />
                        <circle
                          cx="15"
                          cy="95"
                          r="5"
                          fill="none"
                          stroke="black"
                          strokeWidth="2"
                        />
                        <circle
                          cx="65"
                          cy="95"
                          r="5"
                          fill="none"
                          stroke="black"
                          strokeWidth="2"
                        />

                        {/* Headlights */}
                        <ellipse
                          cx="40"
                          cy="8"
                          rx="8"
                          ry="2"
                          fill="none"
                          stroke="black"
                          strokeWidth="1"
                        />

                        {/* Taillights */}
                        <ellipse
                          cx="40"
                          cy="112"
                          rx="8"
                          ry="2"
                          fill="none"
                          stroke="black"
                          strokeWidth="1"
                        />
                      </svg>
                    </div>

                    {/* Side view */}
                    <div style={{ position: 'relative' }}>
                      <svg width="90" height="45" viewBox="0 0 120 60">
                        {/* Car body - side view */}
                        <path
                          d="M10 45 L20 45 L25 35 L35 25 L85 25 L95 35 L100 45 L110 45"
                          fill="none"
                          stroke="black"
                          strokeWidth="2"
                        />

                        {/* Roof */}
                        <path
                          d="M35 25 L40 15 L80 15 L85 25"
                          fill="none"
                          stroke="black"
                          strokeWidth="2"
                        />

                        {/* Windows */}
                        <rect
                          x="42"
                          y="18"
                          width="15"
                          height="7"
                          rx="1"
                          fill="none"
                          stroke="black"
                          strokeWidth="1"
                        />
                        <rect
                          x="60"
                          y="18"
                          width="15"
                          height="7"
                          rx="1"
                          fill="none"
                          stroke="black"
                          strokeWidth="1"
                        />

                        {/* Doors */}
                        <line
                          x1="57"
                          y1="25"
                          x2="57"
                          y2="45"
                          stroke="black"
                          strokeWidth="0.5"
                        />

                        {/* Wheels */}
                        <circle
                          cx="30"
                          cy="50"
                          r="8"
                          fill="none"
                          stroke="black"
                          strokeWidth="2"
                        />
                        <circle
                          cx="90"
                          cy="50"
                          r="8"
                          fill="none"
                          stroke="black"
                          strokeWidth="2"
                        />

                        {/* Headlight */}
                        <circle
                          cx="20"
                          cy="35"
                          r="3"
                          fill="none"
                          stroke="black"
                          strokeWidth="1"
                        />

                        {/* Taillight */}
                        <circle
                          cx="100"
                          cy="35"
                          r="3"
                          fill="none"
                          stroke="black"
                          strokeWidth="1"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Insurance text */}
                <div
                  style={{
                    fontSize: '8px',
                    lineHeight: '1.2',
                    marginTop: '8px',
                  }}
                >
                  <div style={{ marginBottom: '2px' }}>
                    • L'assurance ne couvre pas les accidents causés par le
                    conducteur
                  </div>
                  <div style={{ marginBottom: '2px' }}>
                    • L'assurance ne couvre pas :
                  </div>
                  <div style={{ marginLeft: '8px', marginBottom: '1px' }}>
                    - Les bris de glace, lunette arrière, vitre et rétroviseurs
                    ainsi que
                  </div>
                  <div style={{ marginLeft: '12px', marginBottom: '1px' }}>
                    les feux avants et arrières.
                  </div>
                  <div style={{ marginLeft: '8px', marginBottom: '1px' }}>
                    - Les dommages causés au pneumatiques et para-choque
                  </div>
                  <div style={{ marginLeft: '8px', marginBottom: '1px' }}>
                    - La perte d'équipements, accessoires ainsi que les papiers
                    et les clés
                  </div>
                  <div style={{ marginLeft: '12px', marginBottom: '1px' }}>
                    de la voiture.
                  </div>
                  <div style={{ marginLeft: '8px', marginBottom: '1px' }}>
                    - Remorquage suite d'un accident est à la charge du client
                  </div>
                  <div style={{ marginLeft: '8px', marginBottom: '1px' }}>
                    - Les frais de l'immobilisations de la voiture à la suite
                    d'un accident
                  </div>
                  <div style={{ marginLeft: '12px' }}>
                    même dans le cas où le conducteur n'est pas responsable
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom sections */}
      <div style={{ marginBottom: '4px' }}>
        {/* Age and permit requirements */}
        <div
          style={{ fontSize: '10px', marginBottom: '4px', fontWeight: 'bold' }}
        >
          <div>Âge minimum exigé 25 ans</div>
          <div>Permis délivrée aux moins de 2 ans</div>
          <div>
            Le kilométrage est limité à 300km/jour, tout excès est facturé à
            base de 300 millimes/km
          </div>
          <div style={{ textAlign: 'right' }}>
 يحدد المسافة المقطوعة في 300 كلم في اليوم - كل زيادة تحتسب على أساس 300 مليم في الكلم
          </div>
        </div>

        {/* Kilométrage table */}
        <div style={{ marginBottom: '4px' }}>
          <div
            style={{
              textAlign: 'center',
              fontWeight: 'bold',
              marginBottom: '2px',
              backgroundColor: '#d0d0d0',
              padding: '2px',
              fontSize: '10px',
              border: '1px solid black',
            }}
          >
            KILOMÉTRAGE
          </div>
          <table
            style={{
              width: '100%',
              border: '1px solid black',
              fontSize: '10px',
              borderCollapse: 'collapse',
            }}
          >
            <thead>
              <tr style={{ backgroundColor: '#e0e0e0' }}>
                <th
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    fontWeight: 'bold',
                  }}
                >
                  Départ
                </th>
                <th
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    fontWeight: 'bold',
                  }}
                >
                  Retour
                </th>
                <th
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    fontWeight: 'bold',
                  }}
                >
                  Distance
                </th>
                <th
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    fontWeight: 'bold',
                  }}
                >
                  Moyen/Jour
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                    fontWeight: 'bold',
                  }}
                >
                  {contract.mileage.departure}
                </td>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                    fontWeight: 'bold',
                  }}
                >
                  {contract.mileage.return}
                </td>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                    fontWeight: 'bold',
                  }}
                >
                  {contract.mileage.distance}
                </td>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                    fontWeight: 'bold',
                  }}
                >
                  {contract.mileage.dailyAverage}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Carburant table */}
        <div style={{ marginBottom: '4px' }}>
          <div
            style={{
              textAlign: 'center',
              fontWeight: 'bold',
              marginBottom: '2px',
              backgroundColor: '#d0d0d0',
              padding: '2px',
              fontSize: '10px',
              border: '1px solid black',
            }}
          >
            CARBURANT
          </div>
          <table
            style={{
              width: '100%',
              border: '1px solid black',
              fontSize: '10px',
              borderCollapse: 'collapse',
            }}
          >
            <tbody>
              <tr>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    fontWeight: 'bold',
                  }}
                >
                  Sortie : 0
                </td>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                  }}
                >
                  1/4
                </td>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                  }}
                >
                  1/2
                </td>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                  }}
                >
                  3/4
                </td>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                  }}
                >
                  1
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    fontWeight: 'bold',
                  }}
                >
                  Retour : 0
                </td>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                  }}
                >
                  1/4
                </td>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                  }}
                >
                  1/2
                </td>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                  }}
                >
                  3/4
                </td>
                <td
                  style={{
                    border: '1px solid black',
                    padding: '2px',
                    textAlign: 'center',
                  }}
                >
                  1
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Bottom text */}
        <div
          style={{ fontSize: '9px', marginBottom: '4px', lineHeight: '1.2' }}
        >
          <p style={{ fontWeight: 'bold', marginBottom: '2px' }}>
            J'ai lu les informations et conditions au recto et au verso et je
            les accepte
          </p>
          <p
            style={{
              textAlign: 'right',
              fontWeight: 'bold',
              marginBottom: '2px',
            }}
          >
            اطلعت على المعلومات والشروط المذكورة والمكتوبة وأقبل بالشروط
            المذكورة وأوافق عليها
          </p>
          <p
            style={{
              textAlign: 'left',
              fontWeight: 'bold',
              marginBottom: '3px',
              fontSize: '11px',
            }}
          >
            حرر في : {new Date().toLocaleDateString('fr-FR')}
          </p>
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>
            Lu et approuvé / Signature Client :
          </p>
        </div>

        {/* Signatures and stamp */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'end',
            marginTop: '8px',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                borderBottom: '1px solid black',
                width: '120px',
                height: '20px',
                marginBottom: '2px',
              }}
            ></div>
            <p style={{ fontSize: '8px', fontWeight: 'bold', margin: '0' }}>
              Nom et Signature de l'agent
            </p>
            <p style={{ fontSize: '8px', fontWeight: 'bold', margin: '0' }}>
              {contract.agentName}
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                borderBottom: '1px solid black',
                width: '120px',
                height: '20px',
                marginBottom: '2px',
              }}
            ></div>
            <p style={{ fontSize: '8px', fontWeight: 'bold', margin: '0' }}>
              Signature Client 1
            </p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                borderBottom: '1px solid black',
                width: '120px',
                height: '20px',
                marginBottom: '2px',
              }}
            ></div>
            <p style={{ fontSize: '8px', fontWeight: 'bold', margin: '0' }}>
              Signature Client 2
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};