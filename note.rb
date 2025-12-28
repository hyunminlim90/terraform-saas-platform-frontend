=begin




csrfTokenFetchApi (
    'java-vpc.opentofu.click:6000',
    '/api/v1/auth/csrf-token'
);



case 'java-vpc.opentofu.click:6000':
    setAwsCloudVpcCsrfToken(csrfToken);
    return;


=end