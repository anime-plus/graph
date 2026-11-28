<?php
class IndexControllerSearchModule extends AbstractControllerModule
{
    public static function getUrlParts()
    {
        return ['s/search'];
    }
    
    public static function url()
    {
        return '/s/search';
    }
    
    public static function work(&$controllerContext, &$viewContext)
    {
        $username = trim($_POST['user-name'] ?? '');
        
        if (empty($username)) {
            $viewContext->layoutName = null;
            
            $uri = IndexControllerIndexModule::url();
            
            HttpHeadersHelper::setCurrentHeader('Location', $uri);
            
            return;
        }
        
        if (!preg_match('#^' . UserController::getUserRegex() . '$#', $username)) {
            $viewContext->viewName = 'error-user-invalid';
            
            $viewContext->meta->noIndex = true;

            http_response_code(404);
            
            return;
        }

        $users = array_filter(explode(',', $_COOKIE['users'] ?? ''));

        if (!in_array(strtolower($username), $users))
        {
            $users[] = strtolower($username);
        }

        setcookie('users', implode(',', $users), [
            'expires' => time() + 34560000,
            'path' => '/',
            'domain' => '',
            'secure' => true,
            'httponly' => true,
            'samesite' => 'Lax',
        ]);

        $viewContext->layoutName = null;

        HttpHeadersHelper::setCurrentHeader('Location', UserControllerProfileModule::url($username));
    }
}
