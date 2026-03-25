#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::{Address as _, Ledger}, Address, Env};
use soroban_sdk::token::Client as TokenClient;
use soroban_sdk::token::StellarAssetClient as TokenAdminClient;

fn create_token_contract<'a>(e: &Env, admin: &Address) -> (TokenClient<'a>, TokenAdminClient<'a>) {
    let contract_address = e.register_stellar_asset_contract(admin.clone());
    (
        TokenClient::new(e, &contract_address),
        TokenAdminClient::new(e, &contract_address),
    )
}

#[test]
fn test_piggybank_success() {
    let env = Env::default();
    env.mock_all_auths();
    
    env.ledger().set_timestamp(100);

    let beneficiary = Address::generate(&env);
    let user = Address::generate(&env);
    let admin = Address::generate(&env);

    let (token, token_admin) = create_token_contract(&env, &admin);
    token_admin.mint(&user, &1000);

    let contract_id = env.register_contract(None, Piggybank);
    let client = PiggybankClient::new(&env, &contract_id);
    
    let unlock_time = 200;
    client.init(&beneficiary, &token.address, &unlock_time);

    client.deposit(&user, &100);

    assert_eq!(token.balance(&contract_id), 100);
    assert_eq!(token.balance(&user), 900);

    env.ledger().set_timestamp(201);

    client.withdraw();

    assert_eq!(token.balance(&contract_id), 0);
    assert_eq!(token.balance(&beneficiary), 100);
}

#[test]
#[should_panic(expected = "too early to withdraw")]
fn test_piggybank_too_early() {
    let env = Env::default();
    env.mock_all_auths();
    
    env.ledger().set_timestamp(100);

    let beneficiary = Address::generate(&env);
    let user = Address::generate(&env);
    let admin = Address::generate(&env);

    let (token, token_admin) = create_token_contract(&env, &admin);
    token_admin.mint(&user, &1000);

    let contract_id = env.register_contract(None, Piggybank);
    let client = PiggybankClient::new(&env, &contract_id);
    
    let unlock_time = 200;
    client.init(&beneficiary, &token.address, &unlock_time);

    client.deposit(&user, &100);

    env.ledger().set_timestamp(150);

    client.withdraw();
}
