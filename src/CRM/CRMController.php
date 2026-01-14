<?php
namespace AdminUI\CRM;
use AdminUI\KIAPI\KIAPIService;

class CRMController
{
    protected $kiApi;
    public function __construct()
    {
        $this->kiApi = new KIAPIService();
    }

    public function handleCustomerData($action, $data)
    {
        // All CRM data flows go through KIAPI
        return $this->kiApi->processData('CRM', $action, $data);
    }
}
