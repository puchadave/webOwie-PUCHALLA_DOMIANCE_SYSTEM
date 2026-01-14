<?php
namespace AdminUI\SocialMedia;
use AdminUI\KIAPI\KIAPIService;

class SocialMediaController
{
    protected $kiApi;
    public function __construct()
    {
        $this->kiApi = new KIAPIService();
    }

    public function handleSocialMediaData($action, $data)
    {
        // All Social Media data flows go through KIAPI
        return $this->kiApi->processData('SocialMedia', $action, $data);
    }
}
