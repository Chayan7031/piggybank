#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, token, Address, Env};

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Beneficiary,
    Token,
    UnlockTime,
}

#[contract]
pub struct Piggybank;

#[contractimpl]
impl Piggybank {
    pub fn init(env: Env, beneficiary: Address, token: Address, unlock_time: u64) {
        if env.storage().instance().has(&DataKey::Beneficiary) {
            panic!("already initialized");
        }
        env.storage().instance().set(&DataKey::Beneficiary, &beneficiary);
        env.storage().instance().set(&DataKey::Token, &token);
        env.storage().instance().set(&DataKey::UnlockTime, &unlock_time);
    }

    pub fn deposit(env: Env, from: Address, amount: i128) {
        from.require_auth();
        let token_addr: Address = env.storage().instance().get(&DataKey::Token).unwrap();
        let client = token::Client::new(&env, &token_addr);
        let contract_addr = env.current_contract_address();
        client.transfer(&from, &contract_addr, &amount);
    }

    pub fn withdraw(env: Env) {
        let beneficiary: Address = env.storage().instance().get(&DataKey::Beneficiary).unwrap();
        beneficiary.require_auth();

        let unlock_time: u64 = env.storage().instance().get(&DataKey::UnlockTime).unwrap();
        let current_time = env.ledger().timestamp();
        if current_time < unlock_time {
            panic!("too early to withdraw");
        }

        let token_addr: Address = env.storage().instance().get(&DataKey::Token).unwrap();
        let client = token::Client::new(&env, &token_addr);
        
        let contract_addr = env.current_contract_address();
        let balance = client.balance(&contract_addr);
        client.transfer(&contract_addr, &beneficiary, &balance);
    }
}

mod test;
