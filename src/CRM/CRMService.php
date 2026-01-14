<?php
namespace AdminUI\CRM;
use AdminUI\KIAPI\KIAPIService;

class CRMService
{
    protected $kiApi;
    public function __construct()
    {
        $this->kiApi = new KIAPIService();
    }

    public function processCustomerData($action, $data)
    {
        // All CRM data flows go through KIAPI
        return $this->kiApi->processData('CRM', $action, $data);
    }

    public function generateLead($criteria)
    {
        // KI generiert Leads mit OSINT, SOCMINT, HUMINT, Google Dorks
        return $this->kiApi->processData('CRM', 'generate_lead', $criteria);
    }

    public function qualifyCustomer($customerData)
    {
        // KI qualifiziert Kunden
        return $this->kiApi->processData('CRM', 'qualify_customer', $customerData);
    }
}
