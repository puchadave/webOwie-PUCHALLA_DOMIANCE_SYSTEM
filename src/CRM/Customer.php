<?php
namespace AdminUI\CRM;

class Customer
{
    public $id;
    public $name;
    public $email;
    public $phone;
    public $profilePhoto;
    public $psychoProfile;
    public $strategy;
    public $liquidityAnalysis;
    public $socialMediaProfiles;
    public $socialMediaPosts;
    public $socialMediaComments;
    public $forecasts;
    public $leadSource;
    public $qualified;
    public $createdAt;
    public $updatedAt;
    public $targetGroupQuery;

    public function __construct($data = [])
    {
        foreach ($data as $key => $value) {
            $this->$key = $value;
        }
    }
}
